import express from 'express';
import cors from 'cors';
import { Readable } from 'node:stream';
import path from 'node:path';
import {
  verifyCredentials,
  createToken,
  verifyToken,
  extractBearerToken,
  requireAuth,
} from './auth.js';
import {
  getTelegramStatus,
  uploadBufferToTelegram,
  resolveTelegramFile,
} from './telegram.js';
import {
  loadContent,
  saveContent,
  clearContent,
  getMediaLibrary,
  addMediaLibraryItem,
  removeMediaLibraryItem,
} from './contentStore.js';

const MIME_BY_EXT = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.mov': 'video/quicktime',
  '.m4v': 'video/mp4',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.ogg': 'audio/ogg',
  '.m4a': 'audio/mp4',
  '.json': 'application/json',
};

function inferMimeType(filePath, headerType) {
  if (headerType && headerType !== 'application/octet-stream') {
    return headerType;
  }
  const ext = path.extname(filePath || '').toLowerCase();
  return MIME_BY_EXT[ext] || headerType || 'application/octet-stream';
}

export function createApiApp() {
  const app = express();

  app.use(cors());

  // Health check
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // Auth: Login using admin-credentials.txt
  app.post('/api/auth/login', express.json({ limit: '16kb' }), (req, res) => {
    const { username = '', password = '' } = req.body || {};
    if (!verifyCredentials(username.trim(), password)) {
      return res.status(401).json({ error: 'Invalid username or password.' });
    }
    const token = createToken(username.trim());
    return res.json({ token, username: username.trim() });
  });

  // Auth: Verify current session
  app.get('/api/auth/me', (req, res) => {
    const token = extractBearerToken(req);
    const result = verifyToken(token);
    if (!result.valid) {
      return res.status(401).json({ authenticated: false });
    }
    return res.json({ authenticated: true, username: result.username });
  });

  // Telegram connection status (admin only)
  app.get('/api/telegram/status', requireAuth, async (_req, res) => {
    const status = await getTelegramStatus();
    res.json(status);
  });

  // Public: Load site content overrides
  app.get('/api/content', async (_req, res) => {
    try {
      const result = await loadContent();
      if (result.content && result.content._reset) {
        return res.json({ content: null, source: 'default' });
      }
      return res.json(result);
    } catch (err) {
      return res.status(500).json({ error: err.message || 'Failed to load content' });
    }
  });

  // Admin: Save site content
  app.put('/api/content', requireAuth, express.json({ limit: '5mb' }), async (req, res) => {
    try {
      const payload = req.body;
      if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
        return res.status(400).json({ error: 'Invalid content payload.' });
      }
      // Preserve server-side mediaLibrary items so uploads are never lost on content save
      const existingMedia = await getMediaLibrary();
      const incomingMedia = Array.isArray(payload.mediaLibrary) ? payload.mediaLibrary : [];
      const seen = new Set();
      const mergedMedia = [];
      for (const item of [...existingMedia, ...incomingMedia]) {
        if (item && item.url && !seen.has(item.url)) {
          seen.add(item.url);
          mergedMedia.push(item);
        }
      }
      const result = await saveContent({ ...payload, mediaLibrary: mergedMedia });
      return res.json({ ok: true, ...result });
    } catch (err) {
      return res.status(500).json({ error: err.message || 'Failed to save content' });
    }
  });

  // Admin: Reset site content to defaults
  app.post('/api/content/reset', requireAuth, async (_req, res) => {
    try {
      await clearContent();
      return res.json({ ok: true });
    } catch (err) {
      return res.status(500).json({ error: err.message || 'Failed to reset content' });
    }
  });

  // Admin: Upload asset (image/video/audio) directly to Telegram
  // Note: Telegram Bot API getFile supports downloading files up to 20MB.
  app.post(
    '/api/upload',
    requireAuth,
    express.raw({ type: '*/*', limit: '20mb' }),
    async (req, res) => {
      try {
        const buffer = req.body;
        if (!Buffer.isBuffer(buffer) || buffer.length === 0) {
          return res.status(400).json({ error: 'No file data received.' });
        }

        const rawName = req.headers['x-filename'] || 'upload.bin';
        let filename = 'upload.bin';
        try {
          filename = decodeURIComponent(String(rawName));
        } catch {
          filename = String(rawName);
        }
        const mimeType = String(req.headers['content-type'] || 'application/octet-stream').split(';')[0];

        const uploaded = await uploadBufferToTelegram(
          buffer,
          filename,
          mimeType,
          `clintportfolio:media:${filename}`
        );

        await addMediaLibraryItem(uploaded);

        return res.json(uploaded);
      } catch (err) {
        return res.status(500).json({ error: err.message || 'Upload failed' });
      }
    }
  );

  // Admin: List uploaded media library items
  app.get('/api/media-library', requireAuth, async (_req, res) => {
    try {
      const items = await getMediaLibrary();
      return res.json({ items });
    } catch (err) {
      return res.status(500).json({ error: err.message || 'Failed to load media library' });
    }
  });

  // Admin: Remove an item from the media library index
  app.delete('/api/media-library/:fileId', requireAuth, async (req, res) => {
    try {
      const items = await removeMediaLibraryItem(req.params.fileId);
      return res.json({ ok: true, items });
    } catch (err) {
      return res.status(500).json({ error: err.message || 'Failed to remove media item' });
    }
  });

  // Public: Stream media from Telegram by fileId (supports Range for video/audio)
  app.get('/api/media/:fileId', async (req, res) => {
    try {
      const { fileId } = req.params;
      if (!fileId) return res.status(400).send('Missing fileId');

      const resolved = await resolveTelegramFile(fileId);
      const upstreamHeaders = {};
      if (req.headers.range) {
        upstreamHeaders.Range = req.headers.range;
      }

      const upstream = await fetch(resolved.downloadUrl, { headers: upstreamHeaders });
      if (!upstream.ok && upstream.status !== 206) {
        return res.status(upstream.status).send('Failed to fetch media from Telegram');
      }

      const contentType = inferMimeType(resolved.filePath, upstream.headers.get('content-type'));
      res.status(upstream.status);
      res.setHeader('Content-Type', contentType);
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      res.setHeader('Accept-Ranges', 'bytes');

      const contentLength = upstream.headers.get('content-length');
      if (contentLength) res.setHeader('Content-Length', contentLength);
      const contentRange = upstream.headers.get('content-range');
      if (contentRange) res.setHeader('Content-Range', contentRange);

      if (upstream.body) {
        Readable.fromWeb(upstream.body).pipe(res);
      } else {
        res.end();
      }
    } catch (err) {
      res.status(502).json({ error: err.message || 'Media proxy error' });
    }
  });

  return app;
}
