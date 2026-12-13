import { askHerSeason, methodNotAllowed } from '../lib/herseason.js';

const MAX_BODY_BYTES = 8_000;

function getIdentity(req) {
  const forwarded = req.headers['x-forwarded-for'];
  const address = typeof forwarded === 'string' ? forwarded.split(',')[0].trim() : '';
  return req.headers['x-real-ip'] || address || req.socket?.remoteAddress || '';
}

function parseBody(body) {
  if (typeof body === 'string') {
    if (Buffer.byteLength(body, 'utf8') > MAX_BODY_BYTES) return { status: 413, error: 'Request is too large.' };
    try { return { payload: JSON.parse(body || '{}') }; }
    catch { return { error: 'Please send a valid JSON question.' }; }
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) return { status: 400, error: 'Please send a valid question and audience role.' };
  if (Buffer.byteLength(JSON.stringify(body), 'utf8') > MAX_BODY_BYTES) return { status: 413, error: 'Request is too large.' };
  return { payload: body };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    const result = methodNotAllowed('POST');
    return res.status(result.status).setHeader('Allow', 'POST').setHeader('Cache-Control', 'no-store').json(result.body);
  }
  const parsed = parseBody(req.body);
  if (parsed.error) return res.status(parsed.status || 400).setHeader('Cache-Control', 'no-store').json({ error: parsed.error });

  const result = await askHerSeason(parsed.payload, { identity: getIdentity(req) });
  return res.status(result.status)
    .setHeader('Cache-Control', 'no-store')
    .setHeader('X-Content-Type-Options', 'nosniff')
    .json(result.body);
}
