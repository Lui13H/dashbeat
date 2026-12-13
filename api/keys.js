/* api/keys.js — retorna quantas chaves Gemini estao configuradas e sua ordem */
const ALLOWED_ORIGINS = [
  'https://lui13h.github.io',
  'https://dashbeat-smoky.vercel.app',
];
function isAllowedOrigin(o) {
  if (!o) return false;
  if (ALLOWED_ORIGINS.includes(o)) return true;
  return /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o);
}

/* mesma lógica de classify.js: ordem decrescente por número */
function _loadKeyOrder() {
  const entries = [];
  for (const [name, val] of Object.entries(process.env)) {
    if (!val) continue;
    if (name === 'GEMINI_API_KEY')            entries.push({ n: 1 });
    else { const m = name.match(/^GEMINI_API_KEY_(\d+)$/);
           if (m) entries.push({ n: parseInt(m[1], 10) }); }
  }
  entries.sort((a, b) => b.n - a.n);
  return entries.map(e => e.n);
}

module.exports = function handler(req, res) {
  const origin = req.headers.origin || '';
  const corsOrigin = isAllowedOrigin(origin) ? origin : ALLOWED_ORIGINS[0];
  res.setHeader('Access-Control-Allow-Origin', corsOrigin);
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Vary', 'Origin');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (!isAllowedOrigin(origin)) return res.status(403).end();

  const order = _loadKeyOrder(); // ex.: [4, 3, 2, 1] → slot 0 = chave _4 (ativa)
  res.json({ count: order.length, order });
};
