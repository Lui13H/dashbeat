/* api/seed.js — Vercel Serverless Function
   Recebe lotes de classificações já existentes no cliente e as salva no
   cache compartilhado Upstash Redis. Só a conta autorizada pode usar. */

const ALLOWED_ORIGINS = [
  'https://lui13h.github.io',
  'https://dashbeat-smoky.vercel.app',
];
const ALLOWED_SPOTIFY_USERS = ['Luis.tv'];

function isAllowedOrigin(origin) {
  if (!origin) return false;
  if (ALLOWED_ORIGINS.includes(origin)) return true;
  return /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
}

const _tokenCache = new Map();
const TOKEN_CACHE_MS = 5 * 60 * 1000;
async function _isValidSpotifyToken(token) {
  if (!token) return { valid: false, displayName: null };
  const cacheKey = token.slice(0, 8) + ':' + token.length;
  const now = Date.now();
  const cached = _tokenCache.get(cacheKey);
  if (cached && now < cached.until) return { valid: cached.valid, displayName: cached.displayName };
  try {
    const r = await fetch('https://api.spotify.com/v1/me', {
      headers: { Authorization: `Bearer ${token}` }
    });
    const valid = r.ok;
    const displayName = valid ? ((await r.json()).display_name ?? null) : null;
    _tokenCache.set(cacheKey, { valid, displayName, until: now + TOKEN_CACHE_MS });
    return { valid, displayName };
  } catch { return { valid: false, displayName: null }; }
}

const KV_URL   = process.env.KV_REST_API_URL;
const KV_TOKEN = process.env.KV_REST_API_TOKEN;

function _normStr(s) {
  return String(s).toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/\s+/g, ' ').trim();
}
function _cacheKey(artist, title) {
  return 'gai:v1:' + _normStr(artist) + '|' + _normStr(title);
}

async function _kvMget(keys) {
  if (!KV_URL || !KV_TOKEN || !keys.length) return null;
  try {
    const r = await fetch(`${KV_URL}/pipeline`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${KV_TOKEN}`, 'Content-Type': 'application/json' },
      body: JSON.stringify([['MGET', ...keys]]),
      signal: AbortSignal.timeout ? AbortSignal.timeout(3000) : undefined,
    });
    if (!r.ok) return null;
    const data = await r.json();
    const vals = data?.[0]?.result;
    if (!Array.isArray(vals)) return null;
    return vals.map(v => {
      if (v === null || v === undefined) return null;
      try { return JSON.parse(v); } catch { return null; }
    });
  } catch { return null; }
}

async function _kvPipelineSet(pairs) {
  if (!KV_URL || !KV_TOKEN || !pairs.length) return;
  try {
    const cmds = pairs.map(({ key, value }) => ['SET', key, JSON.stringify(value)]);
    await fetch(`${KV_URL}/pipeline`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${KV_TOKEN}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(cmds),
      signal: AbortSignal.timeout ? AbortSignal.timeout(3000) : undefined,
    });
  } catch (e) {
    console.error('[seed] SET failed:', e.message);
  }
}

/* rate limit separado — mais permissivo para suportar ~10 lotes de 100 por sessão */
const _seedIpLog = new Map();
const SEED_LIMIT     = 20;
const SEED_WINDOW_MS = 60 * 1000;
function _getIp(req) {
  const fwd = req.headers['x-forwarded-for'];
  return (fwd ? fwd.split(',')[0] : req.socket?.remoteAddress || '').trim();
}
function _checkSeedLimit(ip) {
  const now = Date.now();
  let e = _seedIpLog.get(ip);
  if (!e || now - e.windowStart > SEED_WINDOW_MS) {
    _seedIpLog.set(ip, { count: 1, windowStart: now });
    return true;
  }
  e.count++;
  return e.count <= SEED_LIMIT;
}

module.exports = async function handler(req, res) {
  const origin    = req.headers.origin || '';
  const corsOrigin = isAllowedOrigin(origin) ? origin : ALLOWED_ORIGINS[0];
  res.setHeader('Access-Control-Allow-Origin', corsOrigin);
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Vary', 'Origin');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (!isAllowedOrigin(origin))  return res.status(403).json({ error: 'Forbidden' });
  if (req.method !== 'POST')     return res.status(405).json({ error: 'Method not allowed' });
  if (!_checkSeedLimit(_getIp(req)))
    return res.status(429).json({ error: 'Too many requests' });

  const spotifyToken = typeof req.body?.spotifyToken === 'string' ? req.body.spotifyToken : null;
  const { valid, displayName } = await _isValidSpotifyToken(spotifyToken);
  if (!valid) return res.status(403).json({ error: 'Valid Spotify login required' });
  const allowedUsers = process.env.SPOTIFY_ALLOWED_USER_ID
    ? [process.env.SPOTIFY_ALLOWED_USER_ID]
    : ALLOWED_SPOTIFY_USERS;
  if (!allowedUsers.includes(displayName))
    return res.status(403).json({ error: 'Spotify account not authorized' });

  if (!KV_URL || !KV_TOKEN)
    return res.status(500).json({ error: 'KV not configured' });

  const rawItems = req.body?.items;
  if (!Array.isArray(rawItems) || !rawItems.length)
    return res.status(400).json({ error: 'Missing items array' });

  /* valida e normaliza items */
  const items = [];
  let invalid = 0;
  for (const item of rawItems.slice(0, 100)) {
    if (!item?.artist || !item?.title) { invalid++; continue; }
    if (!Array.isArray(item.genres) || !item.genres.length) { invalid++; continue; }
    if (item.model !== 'flash' && item.model !== 'lite') { invalid++; continue; }
    /* genres: array de [name, pct] */
    const validGenres = item.genres.filter(g =>
      Array.isArray(g) && typeof g[0] === 'string' && g[0].trim() &&
      (g[1] === null || (Number.isFinite(g[1]) && g[1] >= 0))
    );
    if (!validGenres.length) { invalid++; continue; }
    items.push({ key: _cacheKey(item.artist, item.title), genres: validGenres, model: item.model });
  }

  if (!items.length) return res.status(200).json({ saved: 0, skipped: 0, invalid });

  /* MGET para verificar estado atual do cache */
  const keys     = items.map(it => it.key);
  const existing = await _kvMget(keys);

  const toSet = [];
  let skipped = 0;
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    const cur  = existing ? existing[i] : null;
    /* Flash sobrescreve Lite; Lite nunca sobrescreve Flash; já Flash → pula */
    if (cur && cur.model === 'flash') { skipped++; continue; }
    /* já tem Lite igual → pula (não atualiza timestamp) */
    if (cur && cur.model === 'lite' && item.model === 'lite') { skipped++; continue; }
    toSet.push({ key: item.key, value: { genres: item.genres, model: item.model, at: Date.now() } });
  }

  if (toSet.length) await _kvPipelineSet(toSet);
  console.log(`[seed] saved=${toSet.length} skipped=${skipped} invalid=${invalid}`);
  return res.status(200).json({ saved: toSet.length, skipped, invalid });
};
