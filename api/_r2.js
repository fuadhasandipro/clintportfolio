// Shared Cloudflare R2 Client Configuration for Vercel Serverless Functions & Local API Server
import dotenv from 'dotenv';
dotenv.config();

import { S3Client, PutObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3';

const accountId = process.env.R2_ACCOUNT_ID || '';
const accessKeyId = process.env.R2_ACCESS_KEY_ID || '';
const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY || '';
export const bucketName = process.env.R2_BUCKET_NAME || 'ctosy-site';
export const publicDomain = process.env.R2_PUBLIC_URL || 'https://pub-4953e6d5d75f402c9e4786edf36adc11.r2.dev';

export const isR2Configured = Boolean(accountId && accessKeyId && secretAccessKey);

export const s3 = isR2Configured
  ? new S3Client({
      region: 'auto',
      endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
      credentials: {
        accessKeyId,
        secretAccessKey,
      },
    })
  : null;

// Read JSON object from R2
export async function getR2Json(key) {
  if (!s3) return null;
  try {
    const cmd = new GetObjectCommand({ Bucket: bucketName, Key: key });
    const res = await s3.send(cmd);
    const bodyStr = await res.Body.transformToString();
    return JSON.parse(bodyStr);
  } catch (err) {
    if (err.name === 'NoSuchKey' || err.$metadata?.httpStatusCode === 404) {
      return null;
    }
    console.error('getR2Json error:', err);
    return null;
  }
}

// Write JSON object to R2
export async function putR2Json(key, data) {
  if (!s3) throw new Error('Cloudflare R2 is not configured with environment variables.');
  const cmd = new PutObjectCommand({
    Bucket: bucketName,
    Key: key,
    Body: JSON.stringify(data, null, 2),
    ContentType: 'application/json',
    CacheControl: 'no-cache',
  });
  return await s3.send(cmd);
}
