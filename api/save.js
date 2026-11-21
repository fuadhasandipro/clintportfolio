// Vercel Serverless Function: POST /api/save
import { isR2Configured, putR2Json } from './_r2.js';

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

  // Verify auth header or body credentials
  const authHeader = req.headers['authorization'] || '';
  const token = authHeader.replace(/^Bearer\s+/i, '');

  const expectedToken = Buffer.from(`${ADMIN_USER}:${ADMIN_PASS}`).toString('base64');

  if (token !== expectedToken && req.body?.credentials?.password !== ADMIN_PASS) {
    return res.status(401).json({ error: 'Unauthorized. Invalid admin credentials.' });
  }

  const { content } = req.body;
  if (!content) {
    return res.status(400).json({ error: 'No content payload provided.' });
  }

  try {
    if (!isR2Configured) {
      return res.status(200).json({
        success: true,
        savedTo: 'local_preview_only',
        message: 'Saved to browser preview! Add R2 environment variables in Vercel to save to Cloudflare R2 permanently.',
      });
    }

    await putR2Json('content/site-content.json', {
      ...content,
      _lastModified: new Date().toISOString(),
    });

    return res.status(200).json({
      success: true,
      savedTo: 'r2',
      message: 'All edits successfully published to Cloudflare R2!',
    });
  } catch (err) {
    console.error('Save error:', err);
    return res.status(500).json({ error: err.message });
  }
}
