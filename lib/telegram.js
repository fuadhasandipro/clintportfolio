import dotenv from 'dotenv';

const TELEGRAM_API = 'https://api.telegram.org';
const FILE_PATH_TTL_MS = 30 * 60 * 1000; // 30 minutes
const filePathCache = new Map();

function getConfig() {
  if (!process.env.TELEGRAM_BOT_TOKEN || !process.env.TELEGRAM_CHAT_ID) {
    dotenv.config({ override: true });
  }
  return {
    token: (process.env.TELEGRAM_BOT_TOKEN || '').trim(),
    chatId: (process.env.TELEGRAM_CHAT_ID || '').trim(),
  };
}

export function isTelegramConfigured() {
  const { token, chatId } = getConfig();
  return Boolean(token && chatId);
}

async function callTelegram(method, params = {}) {
  const { token } = getConfig();
  if (!token) throw new Error('TELEGRAM_BOT_TOKEN is not configured');

  const url = `${TELEGRAM_API}/bot${token}/${method}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });
  const data = await res.json();
  if (!data.ok) {
    throw new Error(data.description || `Telegram API error (${method})`);
  }
  return data.result;
}

export async function getTelegramStatus() {
  const { token, chatId } = getConfig();
  if (!token || !chatId) {
    return {
      configured: false,
      connected: false,
      error: 'Cloud storage is not configured yet.',
    };
  }

  try {
    const me = await callTelegram('getMe');
    const chat = await callTelegram('getChat', { chat_id: chatId });
    return {
      configured: true,
      connected: true,
      botUsername: me.username,
      chatTitle: chat.title || chat.username || String(chat.id),
    };
  } catch (err) {
    return {
      configured: true,
      connected: false,
      error: err.message || 'Failed to connect to cloud storage.',
    };
  }
}

export async function uploadBufferToTelegram(buffer, filename, mimeType = 'application/octet-stream', caption = '') {
  const { token, chatId } = getConfig();
  if (!token || !chatId) {
    throw new Error('Cloud storage is not configured.');
  }

  const form = new FormData();
  form.append('chat_id', chatId);
  if (caption) form.append('caption', caption);
  const blob = new Blob([buffer], { type: mimeType });
  form.append('document', blob, filename || 'upload.bin');

  const res = await fetch(`${TELEGRAM_API}/bot${token}/sendDocument`, {
    method: 'POST',
    body: form,
  });
  const data = await res.json();
  if (!data.ok) {
    throw new Error(data.description || 'Failed to upload media');
  }

  const msg = data.result;
  const doc = msg.document || msg.video || msg.audio || msg.animation || (msg.photo && msg.photo[msg.photo.length - 1]);
  if (!doc || !doc.file_id) {
    throw new Error('Telegram did not return a file_id');
  }

  return {
    fileId: doc.file_id,
    messageId: msg.message_id,
    fileName: doc.file_name || filename,
    mimeType: doc.mime_type || mimeType,
    fileSize: doc.file_size || buffer.length,
    url: `/api/media/${encodeURIComponent(doc.file_id)}`,
  };
}

export async function resolveTelegramFile(fileId) {
  const { token } = getConfig();
  if (!token) throw new Error('TELEGRAM_BOT_TOKEN is not configured');

  const cached = filePathCache.get(fileId);
  if (cached && cached.expiresAt > Date.now()) {
    return cached;
  }

  const fileInfo = await callTelegram('getFile', { file_id: fileId });
  if (!fileInfo.file_path) {
    throw new Error('Telegram did not return a file_path');
  }

  const entry = {
    filePath: fileInfo.file_path,
    fileSize: fileInfo.file_size || 0,
    downloadUrl: `${TELEGRAM_API}/file/bot${token}/${fileInfo.file_path}`,
    expiresAt: Date.now() + FILE_PATH_TTL_MS,
  };
  filePathCache.set(fileId, entry);
  return entry;
}

export async function saveContentToTelegram(contentObj) {
  const { chatId } = getConfig();
  const jsonBuffer = Buffer.from(JSON.stringify(contentObj, null, 2), 'utf8');
  const uploaded = await uploadBufferToTelegram(
    jsonBuffer,
    'site-content.json',
    'application/json',
    `clintportfolio:content:${new Date().toISOString()}`
  );

  // Pin so the latest content JSON can always be loaded via getChat
  await callTelegram('pinChatMessage', {
    chat_id: chatId,
    message_id: uploaded.messageId,
    disable_notification: true,
  });

  return uploaded;
}

export async function loadContentFromTelegram() {
  const { chatId } = getConfig();
  if (!isTelegramConfigured()) return null;

  const chat = await callTelegram('getChat', { chat_id: chatId });
  const pinned = chat.pinned_message;
  if (!pinned || !pinned.document || !pinned.document.file_id) {
    return null;
  }

  const isContentDoc =
    pinned.document.file_name === 'site-content.json' ||
    (pinned.caption && pinned.caption.startsWith('clintportfolio:content'));

  if (!isContentDoc) return null;

  const resolved = await resolveTelegramFile(pinned.document.file_id);
  const res = await fetch(resolved.downloadUrl);
  if (!res.ok) {
    throw new Error(`Failed to download content JSON from Telegram (${res.status})`);
  }
  return await res.json();
}
