import fs from 'node:fs';
import path from 'node:path';
import {
  isTelegramConfigured,
  loadContentFromTelegram,
  saveContentToTelegram,
} from './telegram.js';

const LOCAL_DATA_DIR = path.resolve(process.cwd(), 'data');
const LOCAL_CONTENT_FILE = path.join(LOCAL_DATA_DIR, 'content.json');
const CACHE_TTL_MS = 30 * 1000; // 30 seconds

let cachedContent = null;
let cachedAt = 0;
let cachedSource = 'default';

function readLocalContent() {
  try {
    if (fs.existsSync(LOCAL_CONTENT_FILE)) {
      const raw = fs.readFileSync(LOCAL_CONTENT_FILE, 'utf8');
      return JSON.parse(raw);
    }
  } catch {
    // Ignore local read errors
  }
  return null;
}

function writeLocalContent(data) {
  try {
    if (!fs.existsSync(LOCAL_DATA_DIR)) {
      fs.mkdirSync(LOCAL_DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(LOCAL_CONTENT_FILE, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch {
    return false;
  }
}

export async function loadContent() {
  if (cachedContent && Date.now() - cachedAt < CACHE_TTL_MS) {
    return { content: cachedContent, source: cachedSource };
  }

  if (isTelegramConfigured()) {
    try {
      const tgContent = await loadContentFromTelegram();
      if (tgContent && typeof tgContent === 'object') {
        cachedContent = tgContent;
        cachedAt = Date.now();
        cachedSource = 'telegram';
        return { content: tgContent, source: 'telegram' };
      }
    } catch {
      // Fall back to local content if Telegram fails
    }
  }

  const local = readLocalContent();
  if (local && typeof local === 'object') {
    cachedContent = local;
    cachedAt = Date.now();
    cachedSource = 'local';
    return { content: local, source: 'local' };
  }

  return { content: null, source: 'default' };
}

export async function saveContent(data) {
  cachedContent = data;
  cachedAt = Date.now();

  const savedToLocal = writeLocalContent(data);
  let savedToTelegram = false;
  let telegramError = null;

  if (isTelegramConfigured()) {
    try {
      await saveContentToTelegram(data);
      savedToTelegram = true;
      cachedSource = 'telegram';
    } catch (err) {
      telegramError = err.message || 'Telegram save failed';
      cachedSource = savedToLocal ? 'local' : 'memory';
    }
  } else {
    cachedSource = savedToLocal ? 'local' : 'memory';
  }

  return { savedToLocal, savedToTelegram, telegramError };
}

export async function clearContent() {
  cachedContent = null;
  cachedAt = 0;
  cachedSource = 'default';

  try {
    if (fs.existsSync(LOCAL_CONTENT_FILE)) {
      fs.unlinkSync(LOCAL_CONTENT_FILE);
    }
  } catch {
    // Ignore local delete error
  }

  // If Telegram is configured, save an empty object marker so reset persists
  if (isTelegramConfigured()) {
    try {
      await saveContentToTelegram({ _reset: true });
    } catch {
      // Ignore
    }
  }
}

function extractCloudUrls(obj, found = new Set()) {
  if (!obj) return found;
  if (typeof obj === 'string') {
    if (obj.startsWith('/api/media/')) found.add(obj);
    return found;
  }
  if (Array.isArray(obj)) {
    obj.forEach((item) => extractCloudUrls(item, found));
    return found;
  }
  if (typeof obj === 'object') {
    Object.values(obj).forEach((val) => extractCloudUrls(val, found));
  }
  return found;
}

export async function getMediaLibrary() {
  const { content } = await loadContent();
  const base = content && !content._reset ? content : {};
  const list = Array.isArray(base.mediaLibrary) ? [...base.mediaLibrary] : [];
  const seenUrls = new Set(list.map((i) => i.url));

  // Ensure any /api/media/ URLs already referenced in content appear in the library
  for (const url of extractCloudUrls(base)) {
    if (!seenUrls.has(url)) {
      const fileId = decodeURIComponent(url.replace('/api/media/', ''));
      list.push({
        fileId,
        url,
        fileName: `media-${fileId.slice(0, 8)}`,
        mimeType: 'application/octet-stream',
        fileSize: 0,
        uploadedAt: null,
      });
      seenUrls.add(url);
    }
  }

  return list;
}

export async function addMediaLibraryItem(item) {
  const { content } = await loadContent();
  const base = content && !content._reset ? { ...content } : {};
  const existing = Array.isArray(base.mediaLibrary) ? base.mediaLibrary : [];
  const entry = {
    fileId: item.fileId,
    url: item.url,
    fileName: item.fileName || 'file',
    mimeType: item.mimeType || 'application/octet-stream',
    fileSize: item.fileSize || 0,
    uploadedAt: new Date().toISOString(),
  };

  const deduped = [entry, ...existing.filter((i) => i.fileId !== entry.fileId && i.url !== entry.url)];
  base.mediaLibrary = deduped;
  await saveContent(base);
  return entry;
}

export async function removeMediaLibraryItem(fileId) {
  const { content } = await loadContent();
  const base = content && !content._reset ? { ...content } : {};
  const existing = Array.isArray(base.mediaLibrary) ? base.mediaLibrary : [];
  base.mediaLibrary = existing.filter((i) => i.fileId !== fileId);
  await saveContent(base);
  return base.mediaLibrary;
}
