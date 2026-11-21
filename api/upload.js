// Vercel Serverless Function: POST /api/upload
// Accepts base64 or generates direct presigned upload url to R2
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { isR2Configured, s3, bucketName, publicDomain } from './_r2.js';

const ADMIN_USER = process.env.ADMIN_USER || 'clint';
const ADMIN_PASS = process.env.ADMIN_PASS || 'ClintKeratin#2026!Master';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Auth check
  const authHeader = req.headers['authorization'] || '';
  const token = authHeader.replace(/^Bearer\s+/i, '');
  const expectedToken = Buffer.from(`${ADMIN_USER}:${ADMIN_PASS}`).toString('base64');

  if (token !== expectedToken && req.body?.credentials?.password !== ADMIN_PASS) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const { filename, contentType, base64Data } = req.body || {};

  if (!filename) {
    return res.status(400).json({ error: 'Filename is required' });
  }

  const cleanFilename = `${Date.now()}-${filename.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
  const key = `uploads/${cleanFilename}`;

  try {
    if (!isR2Configured) {
      // If R2 not yet set up, return a mock/data URL indicator
      return res.status(200).json({
        success: true,
        url: base64Data ? `data:${contentType || 'image/jpeg'};base64,${base64Data}` : `/media/${filename}`,
        message: 'Preview mode: Add R2 credentials in Vercel to host media directly on Cloudflare R2.',
      });
    }

    // Direct buffer upload
    if (base64Data) {
      const buffer = Buffer.from(base64Data, 'base64');
      const putCmd = new PutObjectCommand({
        Bucket: bucketName,
        Key: key,
        Body: buffer,
        ContentType: contentType || 'application/octet-stream',
      });
      await s3.send(putCmd);

      const publicUrl = publicDomain 
        ? `${publicDomain.replace(/\/$/, '')}/${key}`
        : `https://${bucketName}.r2.dev/${key}`;

      return res.status(200).json({
        success: true,
        url: publicUrl,
        key,
      });
    }

    // Or presigned URL for large videos/photos
    const putCmd = new PutObjectCommand({
      Bucket: bucketName,
      Key: key,
      ContentType: contentType || 'application/octet-stream',
    });
    const uploadUrl = await getSignedUrl(s3, putCmd, { expiresIn: 3600 });
    const publicUrl = publicDomain 
      ? `${publicDomain.replace(/\/$/, '')}/${key}`
      : `https://${bucketName}.r2.dev/${key}`;

    return res.status(200).json({
      success: true,
      uploadUrl,
      publicUrl,
      key,
    });
  } catch (err) {
    console.error('Upload handler error:', err);
    return res.status(500).json({ error: err.message });
  }
}
