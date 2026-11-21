import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { S3Client, PutObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3001;

// Cloudflare R2 Configuration
const accountId = process.env.R2_ACCOUNT_ID || '';
const accessKeyId = process.env.R2_ACCESS_KEY_ID || '';
const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY || '';
const bucketName = process.env.R2_BUCKET_NAME || 'ctosy-site';
const publicDomain = (process.env.R2_PUBLIC_URL || 'https://pub-4953e6d5d75f402c9e4786edf36adc11.r2.dev').replace(/\/$/, '');

const isR2Configured = Boolean(accountId && accessKeyId && secretAccessKey);

// Admin Credentials
const ADMIN_USER = process.env.ADMIN_USER || 'clint';
const ADMIN_PASS = process.env.ADMIN_PASS || 'ClintKeratin#2026!Master';

const s3 = isR2Configured
  ? new S3Client({
      region: 'auto',
      endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
      credentials: {
        accessKeyId,
        secretAccessKey,
      },
    })
  : null;

app.use(cors());
// Support large base64 uploads (up to 100MB for video files)
app.use(express.json({ limit: '100mb' }));
app.use(express.urlencoded({ extended: true, limit: '100mb' }));

const DATA_DIR = path.join(__dirname, 'data');
const LOCAL_STORAGE_FILE = path.join(DATA_DIR, 'local-site-content.json');
const LOCAL_UPLOADS_DIR = path.join(__dirname, 'public', 'uploads');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}
if (!fs.existsSync(LOCAL_UPLOADS_DIR)) {
  fs.mkdirSync(LOCAL_UPLOADS_DIR, { recursive: true });
}

// Serve local uploads statically as fallback
app.use('/uploads', express.static(LOCAL_UPLOADS_DIR));

// GET /api/r2-status
app.get('/api/r2-status', async (req, res) => {
  if (!isR2Configured || !s3) {
    return res.json({
      connected: false,
      message: 'Cloudflare R2 is not fully configured with credentials.',
      bucket: bucketName,
      publicUrl: publicDomain,
    });
  }

  try {
    return res.json({
      connected: true,
      bucket: bucketName,
      publicUrl: publicDomain,
      accountId: accountId ? `${accountId.slice(0, 6)}...` : 'not set',
    });
  } catch (err) {
    return res.status(500).json({ connected: false, error: err.message });
  }
});

// GET /api/content
app.get('/api/content', async (req, res) => {
  try {
    // 1. Try reading live content from Cloudflare R2
    if (s3) {
      try {
        const cmd = new GetObjectCommand({
          Bucket: bucketName,
          Key: 'content/site-content.json',
        });
        const r2Res = await s3.send(cmd);
        const bodyStr = await r2Res.Body.transformToString();
        const r2Data = JSON.parse(bodyStr);

        // Cache locally for offline backup
        fs.writeFileSync(LOCAL_STORAGE_FILE, JSON.stringify(r2Data, null, 2), 'utf-8');

        return res.json({
          configured: true,
          source: 'cloudflare_r2',
          data: r2Data,
        });
      } catch (r2Err) {
        if (r2Err.name !== 'NoSuchKey' && r2Err.$metadata?.httpStatusCode !== 404) {
          console.warn('R2 fetch notice:', r2Err.message);
        }
      }
    }

    // 2. Fallback to local storage file
    if (fs.existsSync(LOCAL_STORAGE_FILE)) {
      const data = JSON.parse(fs.readFileSync(LOCAL_STORAGE_FILE, 'utf-8'));
      return res.json({ configured: true, source: 'local_cache', data });
    }

    return res.json({ configured: false, data: null });
  } catch (err) {
    console.error('Content fetch error:', err);
    return res.status(500).json({ error: err.message });
  }
});

// POST /api/save
app.post('/api/save', async (req, res) => {
  const { content } = req.body;
  if (!content) {
    return res.status(400).json({ error: 'No content payload' });
  }

  try {
    const enrichedContent = {
      ...content,
      _lastModified: new Date().toISOString(),
    };

    // 1. Save locally
    fs.writeFileSync(LOCAL_STORAGE_FILE, JSON.stringify(enrichedContent, null, 2), 'utf-8');

    // 2. Save to Cloudflare R2
    let r2Success = false;
    let r2Error = null;

    if (s3) {
      try {
        const cmd = new PutObjectCommand({
          Bucket: bucketName,
          Key: 'content/site-content.json',
          Body: JSON.stringify(enrichedContent, null, 2),
          ContentType: 'application/json',
          CacheControl: 'no-cache',
        });
        await s3.send(cmd);
        r2Success = true;
      } catch (err) {
        console.error('Failed to sync content to R2:', err);
        r2Error = err.message;
      }
    }

    return res.json({
      success: true,
      savedTo: r2Success ? 'cloudflare_r2_and_local' : 'local_only',
      r2Configured: isR2Configured,
      r2Synced: r2Success,
      r2Error,
      publicContentUrl: r2Success ? `${publicDomain}/content/site-content.json` : null,
      message: r2Success
        ? 'Successfully published and saved to Cloudflare R2!'
        : 'Saved locally. Cloudflare R2 sync pending.',
    });
  } catch (err) {
    console.error('Local save error:', err);
    return res.status(500).json({ error: err.message });
  }
});

// POST /api/upload
app.post('/api/upload', async (req, res) => {
  const { filename, base64Data, contentType } = req.body || {};
  if (!filename) {
    return res.status(400).json({ error: 'Filename is required' });
  }

  try {
    const cleanFilename = `${Date.now()}-${filename.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
    const r2Key = `uploads/${cleanFilename}`;
    const mimeType = contentType || 'application/octet-stream';

    if (base64Data) {
      const buffer = Buffer.from(base64Data, 'base64');

      // 1. Save locally as fallback
      const localFilePath = path.join(LOCAL_UPLOADS_DIR, cleanFilename);
      fs.writeFileSync(localFilePath, buffer);

      // 2. Upload directly to Cloudflare R2
      if (s3) {
        try {
          const putCmd = new PutObjectCommand({
            Bucket: bucketName,
            Key: r2Key,
            Body: buffer,
            ContentType: mimeType,
          });
          await s3.send(putCmd);

          const publicR2Url = `${publicDomain}/${r2Key}`;
          console.log(`[R2 Upload Success] Uploaded ${cleanFilename} -> ${publicR2Url}`);

          return res.json({
            success: true,
            storage: 'cloudflare_r2',
            url: publicR2Url,
            key: r2Key,
            filename: cleanFilename,
          });
        } catch (r2Err) {
          console.error('[R2 Upload Failed - Falling back to local]:', r2Err);
          return res.json({
            success: true,
            storage: 'local_fallback',
            url: `/uploads/${cleanFilename}`,
            warning: `R2 upload failed (${r2Err.message}). Saved locally.`,
          });
        }
      }

      // If R2 not configured, return local path
      return res.json({
        success: true,
        storage: 'local_only',
        url: `/uploads/${cleanFilename}`,
      });
    }

    return res.json({
      success: true,
      url: `/media/${filename}`,
    });
  } catch (err) {
    console.error('Upload processing error:', err);
    return res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Local API Server running on http://localhost:${PORT}`);
  console.log(`Cloudflare R2 Status: ${isR2Configured ? 'CONNECTED' : 'NOT CONFIGURED'}`);
  if (isR2Configured) {
    console.log(`Bucket: ${bucketName}`);
    console.log(`Public Domain: ${publicDomain}`);
  }
});
