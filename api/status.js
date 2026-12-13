import { getApiStatus, methodNotAllowed } from '../lib/herseason.js';

export default function handler(req, res) {
  if (req.method !== 'GET') {
    const result = methodNotAllowed('GET');
    return res.status(result.status).setHeader('Allow', 'GET').setHeader('Cache-Control', 'no-store').json(result.body);
  }
  return res.status(200).setHeader('Cache-Control', 'no-store').setHeader('X-Content-Type-Options', 'nosniff').json(getApiStatus());
}
