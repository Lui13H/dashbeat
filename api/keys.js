/* api/keys.js — retorna quantas chaves Gemini estao configuradas no servidor */
const ALLOWED_ORIGINS = [
  'https://lui13h.github.io',
  'https://dashbeat-smoky.vercel.app',
];
function isAllowedOrigin(o) {
  if (!o) return false;
  if (ALLOWED_ORIGINS.includes(o)) return true;
  return /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o);
}

module.exports = function handler(req, res) {
  const origin = req.headers.origin || '';
  const corsOrigin = isAllowedOrigin(origin) ? origin : ALLOWED_ORIGINS[0];
  res.setHeader('Access-Control-Allow-Origin', corsOrigin);
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Vary', 'Origin');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (!isAllowedOrigin(origin)) return res.status(403).end();

  let count = 0;
  for (let i = 0; i < 20; i++) {
    if (!process.env[i === 0 ? 'GEMINI_API_KEY' : `GEMINI_API_KEY_${i + 1}`]) break;
    count++;
  }
  res.json({ count });
};
