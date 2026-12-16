import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const CREDENTIALS_FILE = path.resolve(process.cwd(), 'admin-credentials.txt');
const TOKEN_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

export function readCredentials() {
  const creds = {
    username: process.env.ADMIN_USERNAME || 'admin',
    password: process.env.ADMIN_PASSWORD || 'clint2026',
    source: 'env-default',
  };

  try {
    if (fs.existsSync(CREDENTIALS_FILE)) {
      const raw = fs.readFileSync(CREDENTIALS_FILE, 'utf8');
      for (const line of raw.split(/\r?\n/)) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) continue;
        const eqIdx = trimmed.indexOf('=');
        if (eqIdx === -1) continue;
        const key = trimmed.slice(0, eqIdx).trim().toLowerCase();
        const val = trimmed.slice(eqIdx + 1).trim();
        if (key === 'username' && val) creds.username = val;
        if (key === 'password' && val) creds.password = val;
      }
      creds.source = 'admin-credentials.txt';
    }
  } catch {
    // Fallback to env/default if file cannot be read
  }

  return creds;
}

function getSigningSecret() {
  const { username, password } = readCredentials();
  const base = process.env.SESSION_SECRET || `${username}:${password}:clintportfolio-admin`;
  return crypto.createHash('sha256').update(base).digest();
}

function safeEqual(a, b) {
  const bufA = Buffer.from(String(a));
  const bufB = Buffer.from(String(b));
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function verifyCredentials(username, password) {
  const creds = readCredentials();
  return safeEqual(username, creds.username) && safeEqual(password, creds.password);
}

export function createToken(username) {
  const payload = Buffer.from(
    JSON.stringify({ u: username, exp: Date.now() + TOKEN_TTL_MS })
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

export function verifyToken(token) {
  if (!token || typeof token !== 'string') return { valid: false };
  const parts = token.split('.');
  if (parts.length !== 2) return { valid: false };

  const [payload, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(payload)
    .digest('base64url');

  if (!safeEqual(sig, expectedSig)) return { valid: false };

  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!parsed.exp || Date.now() > parsed.exp) return { valid: false };
    return { valid: true, username: parsed.u };
  } catch {
    return { valid: false };
  }
}

export function extractBearerToken(req) {
  const header = req.headers?.authorization || '';
  if (header.startsWith('Bearer ')) {
    return header.slice(7).trim();
  }
  return null;
}

export function requireAuth(req, res, next) {
  const token = extractBearerToken(req);
  const result = verifyToken(token);
  if (!result.valid) {
    return res.status(401).json({ error: 'Unauthorized. Please sign in.' });
  }
  req.adminUser = result.username;
  return next();
}
