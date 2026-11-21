// Vercel Serverless Function: GET /api/r2-status
import { isR2Configured, bucketName, publicDomain } from './_r2.js';

export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const accountId = process.env.R2_ACCOUNT_ID || '';

  return res.status(200).json({
    connected: isR2Configured,
    bucket: bucketName,
    publicUrl: publicDomain,
    accountId: accountId ? `${accountId.slice(0, 6)}...` : 'not set',
  });
}
