// Vercel Serverless Function: GET /api/content
import { isR2Configured, getR2Json } from './_r2.js';

export default async function handler(req, res) {
  // CORS & Cache
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    if (!isR2Configured) {
      return res.status(200).json({
        configured: false,
        message: 'R2 environment variables not yet set in Vercel. Using local default design.',
        data: null,
      });
    }

    const data = await getR2Json('content/site-content.json');
    return res.status(200).json({
      configured: true,
      data: data && data._schemaVersion === 2 ? data : null,
    });
  } catch (err) {
    console.error('Error fetching content:', err);
    return res.status(500).json({ error: err.message });
  }
}
