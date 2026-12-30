/* api/genres.js — Vercel Serverless Function
   Banco compartilhado de gêneros musicais classificados por IA.
   Endpoints:
     GET  /api/genres                                       → {ok:true, count:N}
     OPTIONS /api/genres                                    → 200
     POST {action:'get', tracks:[{artist,title},...]}       → {results:{...}}
     POST {action:'put', items:[{artist,title,genres,...}]} → {saved:N, skipped:N}

   Armazenamento: Upstash Redis (KV_REST_API_URL + KV_REST_API_TOKEN).
   Plano gratuito: 500K comandos/mês, 256MB.
   Formato de chave: gai:v1:{artist_norm}|{title_norm}
   Formato de valor: {genres:[[name,pct],...], model:'flash'|'lite', at:timestamp} */

const KV_URL   = process.env.KV_REST_API_URL;
const KV_TOKEN = process.env.KV_REST_API_TOKEN;

const ALLOWED_ORIGINS = [
  'https://lui13h.github.io',
  'https://dashbeat-smoky.vercel.app',
];

function isAllowedOrigin(origin) {
  if (!origin) return false;
  if (ALLOWED_ORIGINS.includes(origin)) return true;
  return /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
}

/* rate limit separado para leitura e escrita */
const _ipLogRead  = new Map();
const _ipLogWrite = new Map();
const LIMIT_READ  = 20;
const LIMIT_WRITE = 5;
const WINDOW_MS   = 60 * 1000;

function _getIp(req) {
  const fwd = req.headers['x-forwarded-for'];
  return (fwd ? fwd.split(',')[0] : req.socket?.remoteAddress || '').trim();
}

function _checkLimit(map, ip, limit) {
  const now = Date.now();
  let e = map.get(ip);
  if (!e || now - e.windowStart > WINDOW_MS) {
    map.set(ip, { count: 1, windowStart: now });
    return true;
  }
  e.count++;
  return e.count <= limit;
}

/* normalização — idêntica a classify.js */
function _normStr(s) {
  return String(s).toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ').trim();
}

function _cacheKey(artist, title) {
  return 'gai:v1:' + _normStr(artist) + '|' + _normStr(title);
}

function _validateKvEntry(v) {
  return v && typeof v === 'object' && Array.isArray(v.genres) && v.genres.length > 0 && typeof v.model === 'string';
}

/* KV: MGET múltiplas chaves via pipeline */
async function _kvMget(keys) {
  if (!KV_URL || !KV_TOKEN || !keys.length) return null;
  try {
    const r = await fetch(`${KV_URL}/pipeline`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${KV_TOKEN}`, 'Content-Type': 'application/json' },
      body: JSON.stringify([['MGET', ...keys]]),
      signal: AbortSignal.timeout ? AbortSignal.timeout(3000) : undefined,
    });
    if (!r.ok) { console.error('[genres kv] MGET HTTP', r.status); return null; }
    const data = await r.json();
    const vals = data?.[0]?.result;
    if (!Array.isArray(vals)) { console.error('[genres kv] MGET unexpected', JSON.stringify(data).slice(0, 200)); return null; }
    return vals.map(v => {
      if (v === null || v === undefined) return null;
      try { return JSON.parse(v); } catch { return null; }
    });
  } catch (e) {
    console.error('[genres kv] MGET failed:', e.message);
    return null;
  }
}

/* KV: pipeline SET em lote */
async function _kvPipelineSet(pairs) {
  if (!KV_URL || !KV_TOKEN || !pairs.length) return;
  try {
    const cmds = pairs.map(({ key, value }) => ['SET', key, JSON.stringify(value)]);
    const r = await fetch(`${KV_URL}/pipeline`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${KV_TOKEN}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(cmds),
      signal: AbortSignal.timeout ? AbortSignal.timeout(3000) : undefined,
    });
    if (!r.ok) console.error('[genres kv] SET HTTP', r.status);
  } catch (e) {
    console.error('[genres kv] pipeline SET failed:', e.message);
  }
}

/* KV: DBSIZE — total de chaves */
async function _kvDbsize() {
  if (!KV_URL || !KV_TOKEN) return null;
  try {
    const r = await fetch(`${KV_URL}/dbsize`, {
      headers: { 'Authorization': `Bearer ${KV_TOKEN}` },
      signal: AbortSignal.timeout ? AbortSignal.timeout(3000) : undefined,
    });
    if (!r.ok) return null;
    const data = await r.json();
    return typeof data.result === 'number' ? data.result : null;
  } catch { return null; }
}

/* valida um item de gênero */
function _validateItem(item) {
  if (!item || typeof item !== 'object') return 'item must be object';
  if (typeof item.artist !== 'string' || !item.artist.trim()) return 'artist required';
  if (item.artist.length > 200) return 'artist too long';
  if (typeof item.title !== 'string' || !item.title.trim()) return 'title required';
  if (item.title.length > 200) return 'title too long';
  if (!Array.isArray(item.genres)) return 'genres must be array';
  if (item.genres.length < 2 || item.genres.length > 6) return 'genres must have 2-6 items';
  let sum = 0;
  for (const g of item.genres) {
    if (!Array.isArray(g) || g.length < 2) return 'each genre must be [name, pct]';
    if (typeof g[0] !== 'string' || !g[0].trim()) return 'genre name required';
    if (g[0].length > 100) return 'genre name too long';
    const pct = g[1];
    if (!Number.isInteger(pct) || pct < 0 || pct > 100) return 'pct must be integer 0-100';
    sum += pct;
  }
  if (sum < 95 || sum > 105) return `genres pct sum ${sum} not in 95-105`;
  if (item.model !== 'flash' && item.model !== 'lite') return 'model must be flash or lite';
  if (item.at !== undefined && typeof item.at !== 'number') return 'at must be number';
  return null; // válido
}

/* resolução de conflito: deve salvar newItem sobre existing?
   Flash existente bate Lite novo.
   Flash novo bate Lite existente (mesmo com mesma contagem).
   Mais gêneros ganha de menos; empate de modelo+contagem mantém o existente. */
function _shouldSave(existing, newItem) {
  if (!_validateKvEntry(existing)) return true; // sem existente → salva sempre
  if (existing.model === 'flash' && newItem.model === 'lite') return false;
  if (newItem.model === 'flash' && existing.model === 'lite') return true;
  if (existing.genres.length >= newItem.genres.length) return false;
  return true; // novo tem mais gêneros → salva
}

/* campos de dados pessoais não permitidos */
const PERSONAL_FIELDS = ['userId', 'spotifyId', 'email', 'playlistId', 'playlist', 'user', 'uid', 'token'];

module.exports = async function handler(req, res) {
  const origin    = req.headers.origin || '';
  const corsOrigin = isAllowedOrigin(origin) ? origin : ALLOWED_ORIGINS[0];

  res.setHeader('Access-Control-Allow-Origin', corsOrigin);
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Vary', 'Origin');

  if (req.method === 'OPTIONS') return res.status(200).end();

  /* GET → health + total de chaves no KV */
  if (req.method === 'GET') {
    if (!isAllowedOrigin(origin)) return res.status(403).json({ error: 'Forbidden' });
    const count = await _kvDbsize();
    return res.status(200).json(count !== null ? { ok: true, count } : { ok: true });
  }

  if (req.method !== 'POST')      return res.status(405).json({ error: 'Method not allowed' });
  if (!isAllowedOrigin(origin))   return res.status(403).json({ error: 'Forbidden' });

  const action = req.body?.action;
  const ip     = _getIp(req);

  /* ---- action: get ---- */
  if (action === 'get') {
    if (!_checkLimit(_ipLogRead, ip, LIMIT_READ))
      return res.status(429).json({ error: 'Too many requests' });

    const rawTracks = req.body?.tracks;
    if (!Array.isArray(rawTracks) || rawTracks.length === 0)
      return res.status(400).json({ error: 'tracks required' });
    if (rawTracks.length > 200)
      return res.status(400).json({ error: 'max 200 tracks per batch' });

    const tracks = rawTracks
      .filter(t => t && typeof t.artist === 'string' && typeof t.title === 'string' && t.artist.trim() && t.title.trim())
      .map(t => ({ artist: String(t.artist).slice(0, 200).trim(), title: String(t.title).slice(0, 200).trim() }));

    if (!tracks.length) return res.status(400).json({ error: 'No valid tracks' });

    const keys = tracks.map(t => _cacheKey(t.artist, t.title));
    const vals = await _kvMget(keys);

    const results = {};
    for (let i = 0; i < tracks.length; i++) {
      const { artist, title } = tracks[i];
      const mapKey = `${artist}|${title}`;
      const entry  = vals ? vals[i] : null;
      results[mapKey] = _validateKvEntry(entry)
        ? { genres: entry.genres, model: entry.model, at: entry.at || 0 }
        : null;
    }

    return res.status(200).json({ results });
  }

  /* ---- action: put ---- */
  if (action === 'put') {
    if (!_checkLimit(_ipLogWrite, ip, LIMIT_WRITE))
      return res.status(429).json({ error: 'Too many requests' });

    const rawItems = req.body?.items;
    if (!Array.isArray(rawItems) || rawItems.length === 0)
      return res.status(400).json({ error: 'items required' });
    if (rawItems.length > 50)
      return res.status(400).json({ error: 'max 50 items per batch' });

    /* rejeita dados pessoais */
    for (const item of rawItems) {
      if (!item) continue;
      for (const field of PERSONAL_FIELDS) {
        if (field in item)
          return res.status(400).json({ error: `Personal data field '${field}' not allowed` });
      }
    }

    /* valida todos os itens; ignora inválidos (não aborta lote) */
    const validItems = [];
    for (const item of rawItems) {
      const err = _validateItem(item);
      if (err) { console.warn('[genres put] invalid item:', err); continue; }
      validItems.push(item);
    }
    if (!validItems.length) return res.status(400).json({ error: 'No valid items' });

    /* busca entradas existentes para resolução de conflito */
    const keys    = validItems.map(item => _cacheKey(item.artist, item.title));
    const existing = await _kvMget(keys);

    const toSave = [];
    let skipped  = 0;
    for (let i = 0; i < validItems.length; i++) {
      const item = validItems[i];
      const ex   = existing ? existing[i] : null;
      if (_shouldSave(ex, item)) {
        toSave.push({
          key: keys[i],
          value: { genres: item.genres, model: item.model, at: item.at || Date.now() },
        });
      } else {
        skipped++;
      }
    }

    if (toSave.length) await _kvPipelineSet(toSave);

    console.log(`[genres put] saved=${toSave.length} skipped=${skipped}`);
    return res.status(200).json({ saved: toSave.length, skipped });
  }

  return res.status(400).json({ error: 'Unknown action' });
};

/* exporta _shouldSave para testes */
module.exports._shouldSave = _shouldSave;
module.exports._validateItem = _validateItem;
