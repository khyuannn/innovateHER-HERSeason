import http from 'node:http';
import path from 'node:path';
import { readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { askHerSeason, getApiStatus, methodNotAllowed } from './lib/herseason.js';

try { process.loadEnvFile?.(); } catch (error) { if (error.code !== 'ENOENT') throw error; }

const root = path.dirname(fileURLToPath(import.meta.url));
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon' };

function json(res, status, value, headers = {}) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    ...headers,
  });
  res.end(JSON.stringify(value));
}

async function readJson(req) {
  let body = '';
  for await (const chunk of req) {
    body += chunk;
    if (Buffer.byteLength(body, 'utf8') > 8_000) throw Object.assign(new Error('Request is too large.'), { status: 413 });
  }
  try { return JSON.parse(body || '{}'); }
  catch { throw Object.assign(new Error('Please send a valid JSON question.'), { status: 400 }); }
}

async function handleApi(req, res, url) {
  if (url.pathname === '/api/status') {
    if (req.method !== 'GET') return json(res, 405, { error: 'Method not allowed.' }, { Allow: 'GET' });
    return json(res, 200, getApiStatus());
  }
  if (url.pathname !== '/api/ask') return json(res, 404, { error: 'Not found.' });
  if (req.method !== 'POST') return json(res, 405, { error: 'Method not allowed.' }, { Allow: 'POST' });

  let payload;
  try { payload = await readJson(req); }
  catch (error) { return json(res, error.status || 400, { error: error.message }); }

  const result = await askHerSeason(payload, { identity: req.socket.remoteAddress || 'local' });
  return json(res, result.status, result.body);
}

async function serveStatic(res, pathname) {
  const dist = path.join(root, 'dist');
  let file = path.resolve(dist, `.${decodeURIComponent(pathname)}`);
  if (!file.startsWith(`${dist}${path.sep}`) && file !== dist) return json(res, 403, { error: 'Forbidden.' });
  try { if ((await stat(file)).isDirectory()) file = path.join(file, 'index.html'); }
  catch { file = path.join(dist, 'index.html'); }
  try {
    const data = await readFile(file);
    res.writeHead(200, { 'Content-Type': mime[path.extname(file)] || 'application/octet-stream', 'X-Content-Type-Options': 'nosniff' });
    res.end(data);
  } catch {
    json(res, 503, { error: 'Build the frontend with npm run build before starting the production server.' });
  }
}

const server = http.createServer(async (req, res) => {
  let url;
  try { url = new URL(req.url, 'http://localhost'); }
  catch { return json(res, 400, { error: 'Invalid request.' }); }
  if (url.pathname.startsWith('/api/')) return handleApi(req, res, url);
  if (req.method !== 'GET' && req.method !== 'HEAD') return json(res, 405, { error: 'Method not allowed.' });
  return serveStatic(res, url.pathname === '/' ? '/index.html' : url.pathname);
});

const port = Number(process.env.PORT || 3001);
const host = process.env.HOST || '127.0.0.1';
server.listen(port, host, () => console.log(`HERSeason API listening at http://${host}:${port} (${process.env.GEMINI_API_KEY ? `Gemini enabled · ${process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite'}` : 'Gemini not configured'})`));
