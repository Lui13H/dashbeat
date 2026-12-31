/* gemini.js — classificação de gênero por faixa via Gemini Flash API
   Prioridade de gênero: t.gai (IA por faixa) > t.ge (Spotify/outros por artista)
   Expõe: geminiGetCached, geminiTrackGenres, geminiHydrate, geminiGetKey,
           geminiSaveKey, geminiClassify, geminiShowKeyModal             */
(function(){
'use strict';

const KEY_STORE   = 'catalogo-musical:gemini-key';
const CACHE_STORE = 'catalogo-musical:gemini-genres';
const DAILY_STORE = 'catalogo-musical:gemini-daily';
const DIRECT_URL  = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent';
/* URL do proxy Vercel — quando definido, a chave NUNCA sai do servidor.
   Atualizar para a URL do projeto após fazer deploy no Vercel. */
const PROXY_URL   = 'https://dashbeat-smoky.vercel.app/api/classify';
/* usa proxy só em ambientes públicos — bloqueia localhost E redes privadas (Live Server, etc.) */
const _useProxy = () => {
  if (!PROXY_URL) return false;
  const h = location.hostname;
  if (h === 'localhost' || h === '127.0.0.1') return false;
  if (/^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(h)) return false;
  if (!h.includes('.')) return false; // hostname sem ponto (mDNS local, etc.)
  return true;
};
/* detecta ambiente local/dev (exibe aviso no modal e bloqueia auto-start) */
const _isLocalEnv = () => {
  const h = location.hostname;
  return h === 'localhost' || h === '127.0.0.1' ||
         /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(h) ||
         !h.includes('.');
};

/* ---- cache ---- */
let _cache = {};
/* migração: entradas antigas são [[g,pct],...]; novas são {genres,model,at} */
(function(){
  try {
    const raw = JSON.parse(localStorage.getItem(CACHE_STORE) || '{}');
    for (const [k, v] of Object.entries(raw))
      _cache[k] = Array.isArray(v) ? { genres: v, model: 'flash', at: 0 } : v;
  } catch(e) {}
})();
function _ck(artist, title){ return (artist + '|' + title).toLowerCase(); }
function _saveCache(){ try { localStorage.setItem(CACHE_STORE, JSON.stringify(_cache)); } catch(e){} }
function _getCacheEntry(artist, title){ return _cache[_ck(artist, title)] || null; }
function _getCacheModel(artist, title){ const e = _getCacheEntry(artist, title); return e ? (e.model || 'flash') : null; }

/* ---- key ---- */
function getKey(){ return localStorage.getItem(KEY_STORE) || ''; }
function saveKey(k){ try { localStorage.setItem(KEY_STORE, (k||'').trim()); } catch(e){} }

/* ---- cache read ---- */
function getCached(artist, title){ const e = _getCacheEntry(artist, title); return e ? e.genres : null; }

/* ---- hydrate: aplica cache nos objetos de track globais ----
   t.gai     = string[] de nomes (usado em rows() e gráfico de gêneros)
   t.gai_pct = [[genre, pct|null],...] (usado na exibição dos chips com %) */
function hydrate(){
  const pools = [];
  if (window.T && window.T.length) pools.push(window.T);
  if (window.BY_PLAYLIST && window.BY_PLAYLIST !== window.T) pools.push(window.BY_PLAYLIST);
  for (const pool of pools){
    for (const t of pool){
      const ce = _getCacheEntry(t.artist, t.title);
      if (ce && ce.genres){ t.gai = _pairsToNames(ce.genres); t.gai_pct = ce.genres; t.gaiModel = ce.model || 'flash'; t.gaiAt = ce.at || 0; if (ce.fromBank === true) t.gaiFromBank = true; else delete t.gaiFromBank; }
      else { delete t.gai; delete t.gai_pct; delete t.gaiModel; delete t.gaiAt; delete t.gaiFromBank; }
    }
  }
}

/* ---- Batch API call ---- */
/* batchInput: [{id, artist, title}] com id = 't0','t1',…
   Retorna {id: [[genre, pct|null],...]} para os ids classificados.
   Tracks sem resposta válida são omitidas (worker devolve à fila). */
async function classifyApiBatch(batchInput, keySlot, model = 'flash', cacheOnly = false){
  let res;
  if (_useProxy()){
    const payload = { tracks: batchInput, model };
    if (typeof keySlot === 'number') payload.keySlot = keySlot;
    if (cacheOnly) payload.cacheOnly = true;
    /* inclui token do Spotify para verificação de usuário no proxy */
    if (typeof window.spotifyUserToken === 'function') {
      try { const tk = await window.spotifyUserToken(); if (tk) payload.spotifyToken = tk; } catch(e){}
    }
    const _ctrl = new AbortController();
    const _tId  = setTimeout(() => _ctrl.abort(), 290000);
    try {
      res = await fetch(PROXY_URL, {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify(payload),
        signal: _ctrl.signal
      });
    } finally { clearTimeout(_tId); }
  } else {
    /* MODO DIRETO: dev local */
    const key = getKey();
    if (!key) throw Object.assign(new Error('no-key'), {code:'no-key'});
    const userPrompt =
      `Classify each song. For each, identify 2-5 specific music subgenres ordered by prominence. ` +
      `Percentages must be integers and sum to 100. ` +
      `Songs: ${JSON.stringify(batchInput.map(t => ({id:t.id, title:t.title, artist:t.artist})))}` +
      `\nReturn ONLY a JSON array: [{"id":"t0","genres":[{"name":"...","pct":N},...]},...] `;
    res = await fetch(`${DIRECT_URL}?key=${encodeURIComponent(key)}`, {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({
        contents: [{parts:[{text: userPrompt}]}],
        generationConfig: {temperature: 0.1, maxOutputTokens: Math.max(512, batchInput.length * 80)}
      })
    });
  }

  if (res.status === 503){
    let code = 'api-error';
    try { const d = await res.json(); if (d.code === 'no-key-slot') code = 'no-key-slot'; } catch(e){}
    throw Object.assign(new Error(code), {code});
  }
  if (res.status === 429){
    let geminiMsg = '', isDaily = false, retryDelay = null;
    try {
      const d = await res.json();
      geminiMsg  = d.geminiMsg || d.error || '';
      isDaily    = !!d.isDaily;
      retryDelay = typeof d.retryDelay === 'number' ? d.retryDelay : null;
      if (d.details) console.log('[gemini 429] details:', JSON.stringify(d.details), '→ isDaily:', isDaily, 'retryDelay:', retryDelay);
    } catch(e){}
    throw Object.assign(new Error('rate-limit'), {code:'rate-limit', geminiMsg, isDaily, retryDelay});
  }
  if (res.status === 504) throw Object.assign(new Error('timeout'), {code:'timeout'});
  if (res.status === 403) {
    let errMsg = '';
    try { const d = await res.json(); errMsg = d.error || ''; } catch(e){}
    const code = errMsg === 'Spotify account not authorized' ? 'restricted' : 'unauthorized';
    throw Object.assign(new Error(code), {code});
  }
  if (res.status === 400) throw Object.assign(new Error('invalid-key'), {code:'invalid-key'});
  if (!res.ok)            throw Object.assign(new Error('api-error'),   {code:'api-error'});

  const data = await res.json();
  const _thinkTokens   = _useProxy() ? (data.thinkTokens   ?? 0) : (data?.usageMetadata?.thoughtsTokenCount ?? 0);
  const _serverElapsed = _useProxy() ? (data.serverElapsed ?? 0) : 0;
  const _respModel     = _useProxy() ? (data.model || model) : model;
  const rawText = (_useProxy()
    ? (data.text || '')
    : (data.candidates?.[0]?.content?.parts?.[0]?.text || '')
  ).trim();

  let parsed = [];
  if (rawText) {
    try {
      /* com responseSchema o texto já é JSON puro; sem schema pode ter backticks */
      const match = rawText.match(/\[[\s\S]*\]/);
      parsed = JSON.parse(match ? match[0] : rawText);
    } catch(e){
      if (!data.cached || !Object.keys(data.cached || {}).length) {
        console.warn('[gemini parse] rawText preview:', rawText.slice(0, 600));
        throw Object.assign(new Error('parse'), {code:'parse'});
      }
    }
    if (!Array.isArray(parsed)){
      if (!data.cached || !Object.keys(data.cached || {}).length) {
        console.warn('[gemini parse] not array, type:', typeof parsed, 'preview:', rawText.slice(0, 200));
        throw Object.assign(new Error('parse'), {code:'parse'});
      }
      parsed = [];
    }
  }

  const resultsMap  = {};
  const trackModels = {}; // id → model (faixas vindas do cache do servidor)
  for (const item of parsed){
    if (!item?.id || !Array.isArray(item.genres)) continue;
    const pairs = item.genres.slice(0, 5)
      .map(g => [String(g.name || g.genre || '').trim(), Number.isFinite(+g.pct) ? +g.pct : null])
      .filter(([n]) => n);
    if (!pairs.length) continue;
    resultsMap[item.id] = pairs;
    const orig = batchInput.find(t => t.id === item.id);
    if (orig) _cache[_ck(orig.artist, orig.title)] = { genres: pairs, model: _respModel, at: Date.now() };
  }

  /* mescla faixas vindas do cache compartilhado (servidor) */
  if (data.cached && typeof data.cached === 'object') {
    for (const [id, pairs] of Object.entries(data.cached)) {
      if (!resultsMap[id] && Array.isArray(pairs) && pairs.length) {
        resultsMap[id] = pairs;
        const cm = data.cacheModels?.[id] || 'flash';
        trackModels[id] = cm;
        const orig = batchInput.find(t => t.id === id);
        if (orig) _cache[_ck(orig.artist, orig.title)] = { genres: pairs, model: cm, at: Date.now() };
      }
    }
  }
  _saveCache();

  if (data.cacheStats)
    console.log(`[gemini cache] hits=${data.cacheStats.hits} misses=${data.cacheStats.misses}`);

  const sent      = batchInput.length;
  const returned  = parsed.length;
  const valid     = Object.keys(resultsMap).length;
  const truncated = returned < sent;
  console.log(
    `[gemini resp] sent=${sent} parsed=${returned} valid=${valid}` +
    (truncated ? ` ⚠️ truncated(${returned}/${sent})` : '') +
    ` rawLen=${rawText.length}chars`
  );

  return { resultsMap, thinkTokens: _thinkTokens, serverElapsed: _serverElapsed, respModel: _respModel, trackModels };
}

/* wrapper single-track — retrocompatibilidade com window.geminiClassify */
async function classifyApi(artist, title, keySlot, model = 'flash'){
  const cached = getCached(artist, title);
  if (cached) return cached;
  const { resultsMap: map } = await classifyApiBatch([{id:'t0', artist, title}], keySlot, model);
  if (!map['t0']) throw Object.assign(new Error('parse'), {code:'parse'});
  return map['t0'];
}

/* extrai só os nomes de um resultado do cache ([[genre,pct],...] ou string[] legado) */
function _pairsToNames(pairs){
  if (!pairs) return null;
  if (typeof pairs[0] === 'string') return pairs; // legado
  return pairs.map(([g]) => g);
}

/* ================================================================
   HELPERS
   ================================================================ */
/* próxima meia-noite no horário do Pacífico (PST=UTC-8 / PDT=UTC-7, respeita DST) */
function _msToReset(){
  const now = new Date();
  const f = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Los_Angeles',
    year:'numeric', month:'2-digit', day:'2-digit',
    hour:'2-digit', minute:'2-digit', second:'2-digit', hour12: false
  });
  const parts = f.formatToParts(now);
  const get = type => parseInt(parts.find(p => p.type === type).value);
  const yr = get('year'), mo = get('month'), dy = get('day');
  const hr = get('hour') % 24, mi = get('minute'), se = get('second');
  /* diferença entre LA-time-como-UTC e UTC real = offset negativo */
  const offsetMs = Date.UTC(yr, mo - 1, dy, hr, mi, se) - now.getTime();
  /* amanhã meia-noite LA em UTC */
  return Date.UTC(yr, mo - 1, dy + 1, 0, 0, 0) - offsetMs - now.getTime();
}
function _timeToReset(){
  const diff = _msToReset();
  const h = Math.floor(diff / 3_600_000);
  const m = Math.floor((diff % 3_600_000) / 60_000);
  return h > 0 ? `${h}h ${m}min` : `${m}min`;
}
/* hora do reset em horário de Brasília (varia conforme PST/PDT) */
function _resetTimeStr(){
  return new Date(Date.now() + _msToReset()).toLocaleTimeString('pt-BR', {
    timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit'
  }) + ' BRT';
}
/* label compacto para chip de chave diária:
   > 30min → "⛔ HH:MM" (hora local BRT do reset)
   ≤ 30min → "⏳ Xmin" ou "⏳" */
function _chipResetLbl(retryAt){
  if (!retryAt) return '⏳';
  const ms = retryAt - Date.now();
  if (ms > 30 * 60 * 1000)
    return '⛔ ' + new Date(retryAt).toLocaleTimeString('pt-BR', {timeZone:'America/Sao_Paulo', hour:'2-digit', minute:'2-digit'});
  const m = Math.max(0, Math.ceil(ms / 60000));
  return m > 0 ? `⏳ ${m}min` : '⏳';
}
function _chipResetTip(retryAt){
  if (!retryAt) return 'Sem cota';
  const ms = retryAt - Date.now();
  if (ms > 30 * 60 * 1000){
    const t = new Date(retryAt).toLocaleTimeString('pt-BR', {timeZone:'America/Sao_Paulo', hour:'2-digit', minute:'2-digit'});
    return `Sem cota · Reinicia às ${t} BRT`;
  }
  const m = Math.max(0, Math.ceil(ms / 60000));
  return m > 0 ? `Sem cota · Tenta em ${m}min` : 'Sem cota';
}
/* persiste / restaura estado de limite diário por keyNum (não por slot/posição).
   Isso evita herdar o bloqueio da chave antiga quando uma nova chave vira slot 0. */
let _pendingDailyState = null; // lido por _loadDailyState, aplicado por _applyDailyState
function _loadDailyState(){
  try { _pendingDailyState = JSON.parse(localStorage.getItem(DAILY_STORE) || '{}'); }
  catch(e) { _pendingDailyState = {}; }
}
function _applyDailyState(){
  if (!_pendingDailyState) return;
  const now = Date.now();
  for (const w of _workers){
    if (!w.keyNum) continue;
    const entry = _pendingDailyState[w.keyNum];
    if (!entry) continue;
    /* novo formato: { flash: {dailyUntil}, lite: {dailyUntil} } */
    if (entry.flash?.dailyUntil > now){ w.dailyFlash = true; w.dailyUntilFlash = entry.flash.dailyUntil; }
    if (entry.lite?.dailyUntil  > now){ w.dailyLite  = true; w.dailyUntilLite  = entry.lite.dailyUntil; }
    /* legado: { dailyUntil } → trata como flash */
    if (!entry.flash && entry.dailyUntil > now){ w.dailyFlash = true; w.dailyUntilFlash = entry.dailyUntil; }
    /* restaura timestamps de próxima tentativa */
    if (entry.flash?.nextRetry) w.nextRetryFlash = entry.flash.nextRetry;
    if (entry.nextRetry)        w.nextRetry      = entry.nextRetry;
    /* estado computado */
    w.daily = w.dailyFlash && w.dailyLite;
    if (w.dailyFlash && !w.dailyLite) w.model = 'lite';
    if (w.daily) w.dailyUntil = Math.max(w.dailyUntilFlash, w.dailyUntilLite);
  }
  _pendingDailyState = null;
}
function _saveDailyState(){
  try {
    const state = {};
    for (const w of _workers){
      if (w.noKey || !w.keyNum) continue;
      const entry = {};
      if (w.dailyFlash && w.dailyUntilFlash) entry.flash = { dailyUntil: w.dailyUntilFlash, nextRetry: w.nextRetryFlash || 0 };
      if (w.dailyLite  && w.dailyUntilLite)  entry.lite  = { dailyUntil: w.dailyUntilLite };
      if (w.daily && w.nextRetry) entry.nextRetry = w.nextRetry;
      if (Object.keys(entry).length) state[w.keyNum] = entry;
    }
    localStorage.setItem(DAILY_STORE, JSON.stringify(state));
  } catch(e) {}
}
/* quando o top-key ativo esgota flash+lite, ativa a próxima chave de reserva */
function _promoteReserveKey(){
  const totalKeys = _workers.filter(w => !w.noKey).length;
  if (_activeKeyCount >= totalKeys) return;
  _activeKeyCount++;
  const nextW = _workers.find(x => x.keySlot === _activeKeyCount - 1 && !x.noKey);
  if (nextW && !nextW.daily && _running && !_paused)
    nextW.timer = setTimeout(() => _processNext(nextW), 300);
  _saveDailyState();
  _updateModalLive();
}
/* quando a chave principal (keySlot 0) volta a ter cota, volta a ser a única ativa */
function _demotePrimaryRecovers(){
  if (_activeKeyCount <= 1) return;
  _activeKeyCount = 1;
  _updateModalLive();
}

/* após reload com daily persistido, reagenda tentativas usando o timestamp salvo;
   se já passou, dispara imediatamente (delay=0) */
function _rescheduleDailyTimers(){
  const retryMs = 10 * 60 * 1000;
  for (const w of _workers){
    if (w.noKey) continue;
    if (w.dailyFlash && !w.dailyLite){
      const delay = w.nextRetryFlash > Date.now() ? w.nextRetryFlash - Date.now() : 0;
      if (!delay) w.nextRetryFlash = Date.now();
      clearTimeout(w.flashTimer);
      w.flashTimer = setTimeout(() => {
        w.dailyFlash = false; w.retries = 0; w.model = 'flash';
        if (w.keySlot === 0) _demotePrimaryRecovers();
        if (_running && !_paused) _processNext(w);
        else startQueue();
      }, delay);
    } else if (w.daily){
      const delay = w.nextRetry > Date.now() ? w.nextRetry - Date.now() : 0;
      if (!delay) w.nextRetry = Date.now();
      clearTimeout(w.timer);
      w.timer = setTimeout(() => {
        w.daily = false; w.dailyFlash = false; w.dailyLite = false; w.retries = 0; w.model = 'flash';
        if (w.keySlot === 0) _demotePrimaryRecovers();
        if (_running && !_paused) _processNext(w);
        else startQueue();
      }, delay);
    }
  }
}
/* limpa daily de todas as chaves e retesta imediatamente */
function _retestKeys(){
  for (const w of _workers){
    if (!w.noKey){
      clearTimeout(w.timer); w.timer = null;
      clearTimeout(w.flashTimer); w.flashTimer = null;
      w.daily = false; w.dailyUntil = 0;
      w.dailyFlash = false; w.dailyUntilFlash = 0; w.nextRetryFlash = 0;
      w.dailyLite  = false; w.dailyUntilLite  = 0;
      w.model = 'flash'; w.state = 'idle';
    }
  }
  _activeKeyCount = 1; // volta para chave principal
  _saveDailyState();
  if (_running && !_paused){
    let off = 0;
    _workers.filter(w => !w.noKey && !w.daily && w.keySlot < _activeKeyCount)
      .forEach(w => { w.timer = setTimeout(() => _processNext(w), off); off += 300; });
  } else {
    startQueue();
  }
  _updateDonut('running');
  _updateModalLive();
}
function _e(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function trackGenres(t){ return t.gai || t.ge || null; }

/* ================================================================
   FILA DE CLASSIFICAÇÃO AUTOMÁTICA — dois workers paralelos
   ================================================================ */
let _queue   = [];   // tracks ainda não classificadas (compartilhada)
let _done    = [];   // {t, pairs} últimas classificadas (recency/animação)
let _doneFilter = 'all'; // 'all' | 'flash' | 'lite'
let _phase   = 0;    // 0=inativo 1=banco 2=classificando 3=refinando
let _running = false;
let _paused  = false;
let _sessionCount = 0;  // classificações feitas nesta sessão (reset ao iniciar)
window._geminiBlocked = false; // true quando conta restrita/sem chave

/* ---- lock entre abas ---- */
const IA_LOCK_KEY = 'catalogo-musical:ia-lock';
const IA_LOCK_TTL = 30000; // 30s
let _iaLockRenewTimer = null;
function _acquireIaLock(){
  try {
    const raw = localStorage.getItem(IA_LOCK_KEY);
    if (raw){ const { ts } = JSON.parse(raw); if (Date.now() - ts < IA_LOCK_TTL) return false; }
    localStorage.setItem(IA_LOCK_KEY, JSON.stringify({ ts: Date.now() }));
    return true;
  } catch(e){ return true; }
}
function _renewIaLock(){
  try { localStorage.setItem(IA_LOCK_KEY, JSON.stringify({ ts: Date.now() })); } catch(e){}
}
function _releaseIaLock(){
  try { localStorage.removeItem(IA_LOCK_KEY); } catch(e){}
  if (_iaLockRenewTimer){ clearInterval(_iaLockRenewTimer); _iaLockRenewTimer = null; }
}
function _startLockRenew(){
  if (_iaLockRenewTimer) clearInterval(_iaLockRenewTimer);
  _iaLockRenewTimer = setInterval(() => { if (_running && !_paused) _renewIaLock(); }, 10000);
}
const _bankCheckedAt  = new Map(); // key → timestamp da última consulta ao banco sem resultado
let _bankAutoDebounce  = null;
let _legacySyncDebounce = null;
window._bancoStatus = 'unknown'; // 'unknown' | 'ok' | 'offline'
let _avgMs   = 8000; // média móvel por faixa individual
const RATE_MS          = 5000; // delay mínimo entre lotes (12 req/min < 15 RPM)
const BATCH_SIZE       = 30;   // músicas por requisição
let _activeKeyCount = 1;  // quantas chaves ativas; promove quando a principal esgota
let _avgBatchMs = 15000; // média móvel por lote (elapsed + RATE_MS)

const MAX_WORKERS = 10;
const _workers = Array.from({length: MAX_WORKERS}, (_, i) =>
  ({ keySlot: i, keyNum: 0, current: null, retries: 0, timer: null, flashTimer: null,
     daily: false, dailyUntil: 0, nextRetry: 0,
     model: 'flash', inProgress: false,
     dailyFlash: false, dailyUntilFlash: 0, nextRetryFlash: 0,
     dailyLite:  false, dailyUntilLite:  0,
     batchSize: BATCH_SIZE, batchCurrent: 0, batchTracks: null, limitUntil: 0,
     reqStart: 0, state: 'idle', noKey: false, seen: false }));

/* track em processo por qualquer worker (para o modal) */
function _anyCurrent(){ return _workers.map(w => w.current).filter(Boolean); }
/* todos os workers parados por limite diário (exclui slots sem chave) */
function _allDaily(){ return _workers.filter(w => !w.noKey).every(w => w.daily || !_running); }

/* popula _done com faixas já classificadas (animação do modal) */
function _buildDoneFromCache(){
  const all = window.T || [];
  const doneSet = new Set(_done.map(d => d.t));
  const recent = all
    .filter(t => t.gai_pct && t.gai_pct.length && !doneSet.has(t))
    .sort((a, b) => (b.gaiAt || 0) - (a.gaiAt || 0))
    .slice(0, 20);
  _done = [..._done, ...recent.map(t => ({t, pairs: t.gai_pct, model: t.gaiModel || 'flash'}))];
}

/* fila completa (compat. com modo local) */
function _buildQueue(){
  const all = window.T || [];
  const plIds = window.state && window.state.playlistIds;
  const freshAll = all.filter(t => !t.gai && !t.gaiFromBank);
  const plFirst  = plIds ? freshAll.filter(t => t.m && plIds.has(t.m.id)) : [];
  const restFresh = freshAll.filter(t => !plFirst.includes(t));
  const reclassify = all
    .filter(t => t.gai && t.gaiModel === 'lite' && !t.gaiFromBank)
    .map(t => ({ ...t, _reclassify: true }));
  _queue = [...plFirst, ...restFresh, ...reclassify];
  _buildDoneFromCache();
}

/* fila fase 2: faixas sem nenhum gênero */
function _buildQueuePhase2(){
  const all = window.T || [];
  const plIds = window.state && window.state.playlistIds;
  const freshAll  = all.filter(t => !t.gai && !t.gaiFromBank);
  const plFirst   = plIds ? freshAll.filter(t => t.m && plIds.has(t.m.id)) : [];
  const restFresh = freshAll.filter(t => !plFirst.includes(t));
  _queue = [...plFirst, ...restFresh];
}

/* fila fase 3: faixas Lite → refinamento Flash */
function _buildQueuePhase3(){
  _queue = (window.T || [])
    .filter(t => t.gai && t.gaiModel === 'lite')
    .map(t => ({ ...t, _reclassify: true }));
}

const SESSION_LIMIT = 200; // classificações por sessão (soft limit)
function _applyResult(t, pairs, model = 'flash'){
  t.gai      = _pairsToNames(pairs);
  t.gai_pct  = typeof pairs[0] === 'string' ? pairs.map(g => [g, null]) : pairs;
  t.gaiModel = model;
  t.gaiAt    = Date.now();
  _done.unshift({t, pairs: t.gai_pct, model});
  if (_done.length > 20) _done.length = 20;
  _sessionCount++;
  if (_sessionCount >= SESSION_LIMIT && _running && !_paused){
    pauseQueue();
    toast(`⏸ ${SESSION_LIMIT} faixas classificadas nesta sessão — clique em "Gênero IA" para continuar`);
  }
}

async function _processNext(w){
  if (w.inProgress || _paused || !_running) return;
  w.inProgress = true;

  /* worker de reserva não deve estar rodando */
  if (w.keySlot >= _activeKeyCount){ w.current = null; w.state = 'idle'; w.inProgress = false; return; }

  /* determina modelo: flash → lite quando flash esgotado; ambos esgotados → promove próxima chave */
  if (w.dailyFlash && !w.dailyLite) w.model = 'lite';
  else if (!w.dailyFlash)           w.model = 'flash';
  else {
    w.daily = true; w.state = 'daily'; w.inProgress = false;
    if (w.keySlot === _activeKeyCount - 1) _promoteReserveKey(); // ativa próxima chave de reserva
    return;
  }

  const activeW = () => _workers.filter(x => x.keySlot < _activeKeyCount && !x.noKey);

  /* limpa itens da fila que já não precisam ser processados */
  while (_queue.length) {
    const item = _queue[0];
    if (item._reclassify) {
      if (_getCacheModel(item.artist, item.title) !== 'lite') { _queue.shift(); continue; }
    } else {
      if (item.gai) { _queue.shift(); continue; }
    }
    break;
  }

  /* lite só processa itens frescos — aguarda quando encontra reclassify */
  if (w.model === 'lite' && _queue.length && _queue[0]._reclassify){
    w.current = null; w.state = 'daily'; w.inProgress = false;
    /* se flash desta chave já está daily, o Lite nunca vai adiantar aqui — promove */
    if (w.dailyFlash && _queue.every(i => i._reclassify) && w.keySlot === _activeKeyCount - 1)
      _promoteReserveKey();
    _updateDonut(); _updateModalLive();
    return;
  }

  if (!_queue.length){
    w.current = null; w.state = 'idle'; w.inProgress = false;
    if (activeW().every(x => !x.current) && !_queue.length) _finish();
    return;
  }

  /* monta lote respeitando modelo atual */
  const batch = [];
  while (batch.length < w.batchSize && _queue.length){
    const item = _queue[0];
    if (item._reclassify && w.model !== 'flash') break; // lite não reclassifica
    _queue.shift();
    if (!item._reclassify && item.gai) continue; // fresh já classificada entre-tempo
    batch.push(item);
  }
  if (!batch.length){
    w.current = null; w.state = 'idle'; w.inProgress = false;
    if (activeW().every(x => !x.current) && !_queue.length) _finish();
    return;
  }

  w.current      = batch[0];
  w.batchCurrent = batch.length;
  w.batchTracks  = batch;
  w.reqStart     = Date.now();
  w.state        = 'active';
  _updateDonut();
  _updateModalLive();

  try {
    const batchInput = batch.map((t, i) => ({id:`t${i}`, artist:t.artist, title:t.title}));
    const { resultsMap, thinkTokens, serverElapsed, respModel, trackModels } =
      await classifyApiBatch(batchInput, _useProxy() ? w.keySlot : undefined, w.model);

    const elapsed = Date.now() - w.reqStart;
    _avgBatchMs = Math.round(_avgBatchMs * 0.75 + (elapsed + RATE_MS) * 0.25);

    const failed = [];
    for (let i = 0; i < batch.length; i++){
      const item  = batch[i];
      const id    = `t${i}`;
      const pairs = resultsMap[id];
      if (pairs && pairs.length){
        /* para reclassify: atualiza o track original em window.T */
        const origTrack = item._reclassify
          ? (window.T || []).find(t => t.artist === item.artist && t.title === item.title) || item
          : item;
        /* modelo por faixa: cache do servidor pode retornar Flash para request Lite */
        const usedModel = (trackModels && trackModels[id]) || respModel || w.model;
        _applyResult(origTrack, pairs, usedModel);
      } else {
        failed.push(item);
      }
    }
    if (failed.length) _queue.unshift(...failed);

    /* enfileira resultados Flash novos para envio ao banco compartilhado (via BancoQueue) */
    if (window.BancoQueue) {
      const toQueue = [];
      for (let i = 0; i < batch.length; i++){
        const item  = batch[i];
        const id    = `t${i}`;
        const pairs = resultsMap[id];
        if (!pairs || !pairs.length) continue;
        const usedModel = (trackModels && trackModels[id]) || respModel || w.model;
        if (usedModel !== 'flash') continue;
        const origTrack = item._reclassify
          ? (window.T || []).find(t => t.artist === item.artist && t.title === item.title) || item
          : item;
        if (!origTrack.gaiManual && !origTrack.gaiFromBank)
          toQueue.push({ artist: origTrack.artist, title: origTrack.title, genres: pairs, model: 'flash', at: Date.now() });
      }
      if (toQueue.length) window.BancoQueue.add(toQueue);
    }

    console.log(
      `[gemini batch] slot=${w.keySlot} model=${respModel || w.model} sent=${batch.length} ok=${batch.length - failed.length}` +
      (failed.length ? ` back=${failed.length}` : '') +
      ` elapsed=${elapsed}ms serverMs=${serverElapsed} thinkTokens=${thinkTokens} queueLeft=${_queue.length}`
    );

    w.current = null; w.batchTracks = null; w.retries = 0; w.state = 'idle'; w.seen = true;
    _updateDonut();
    _updateModalLive();
    if (typeof render === 'function') render();
    _scheduleStatsRefresh();
    w.inProgress = false;
    w.timer = setTimeout(() => _processNext(w), RATE_MS);

  } catch(err){
    _queue.unshift(...batch);
    w.current = null; w.batchTracks = null;
    console.warn(`[gemini fail] slot=${w.keySlot} model=${w.model} code=${err.code||err.name||'?'} elapsed=${Date.now()-w.reqStart}ms back=${batch.length} queueLeft=${_queue.length}`);

    if (err.code === 'rate-limit'){
      w.seen = true;
      w.retries++;
      const isDaily = err.isDaily
        || (typeof err.retryDelay === 'number' && err.retryDelay > 15 * 60)
        || !!(err.geminiMsg && /\bday\b|daily|per_day/i.test(err.geminiMsg));

      if (isDaily){
        const retryMs = _msToReset(); /* cota diária → timer até meia-noite Pacífico */
        if (w.model === 'flash'){
          /* flash esgotado: troca para lite imediatamente */
          w.dailyFlash = true; w.dailyUntilFlash = Date.now() + _msToReset();
          w.nextRetryFlash = Date.now() + retryMs;
          clearTimeout(w.flashTimer);
          w.flashTimer = setTimeout(() => {
            w.dailyFlash = false; w.retries = 0; w.model = 'flash';
            if (w.keySlot === 0) _demotePrimaryRecovers();
            if (_running && !_paused) _processNext(w);
            else startQueue();
          }, retryMs);
          _saveDailyState();
          /* se só resta refino Flash, o Lite não adianta — promove já */
          if (_queue.every(i => i._reclassify) && w.keySlot === _activeKeyCount - 1) _promoteReserveKey();
          w.model = 'lite'; w.state = 'idle';
          _updateDonut(); _updateModalLive();
          w.inProgress = false;
          setTimeout(() => { if (_running && !_paused) _processNext(w); }, 500);
        } else {
          /* lite esgotado */
          w.dailyLite = true; w.dailyUntilLite = Date.now() + _msToReset();
          if (w.dailyFlash){
            /* ambos esgotados: worker para; promove próxima chave se for o top ativo */
            w.daily = true; w.state = 'daily';
            w.dailyUntil = Date.now() + _msToReset();
            w.nextRetry  = Date.now() + retryMs;
            w.inProgress = false;
            clearTimeout(w.timer);
            w.timer = setTimeout(() => {
              w.daily = false; w.dailyFlash = false; w.dailyLite = false; w.retries = 0; w.model = 'flash';
              if (w.keySlot === 0) _demotePrimaryRecovers();
              if (_running && !_paused) _processNext(w);
              else startQueue();
            }, retryMs);
            if (w.keySlot === _activeKeyCount - 1) _promoteReserveKey();
          } else {
            /* flash ainda disponível: volta para flash */
            w.model = 'flash'; w.state = 'idle';
            w.inProgress = false;
            setTimeout(() => { if (_running && !_paused) _processNext(w); }, 500);
          }
          _saveDailyState();
          _updateDonut(activeW().every(x => x.daily) ? 'daily' : 'limit');
          _updateModalLive();
        }

      } else {
        const wait = err.retryDelay
          ? err.retryDelay * 1000 + 1000
          : Math.min(15000 * Math.pow(2, w.retries - 1), 120000);
        w.limitUntil = Date.now() + wait;
        w.state = 'limit';
        _updateDonut('limit');
        w.inProgress = false;
        w.timer = setTimeout(() => _processNext(w), wait);
      }

    } else if (err.code === 'timeout' || err.name === 'AbortError'){
      w.state = 'idle';
      w.inProgress = false;
      w.timer = setTimeout(() => _processNext(w), RATE_MS);

    } else if (err.code === 'parse' && batch.length > 1){
      w.batchSize = Math.max(1, Math.floor(w.batchSize / 2));
      w.retries   = 0;
      w.inProgress = false;
      w.timer     = setTimeout(() => _processNext(w), RATE_MS);

    } else if (err.code === 'no-key-slot'){
      w.noKey = true; w.state = 'no-key'; w.daily = true; w.inProgress = false;
      if (_workers.every(x => x.noKey)) window._geminiBlocked = true;

    } else if (err.code === 'restricted'){
      w.inProgress = false;
      window._geminiBlocked = true;
      _stopQueue();
      toast('A classificação por IA está restrita no momento');
      _updateDonut('error');
    } else if (err.code === 'unauthorized'){
      w.inProgress = false;
      window._geminiBlocked = true;
      _stopQueue();
      toast('Classificação bloqueada — faça login com o Spotify primeiro');
      _updateDonut('error');
    } else if (err.code === 'invalid-key'){
      w.inProgress = false;
      _stopQueue();
      toast('Chave do Gemini inválida — verifique em ai.google.dev');
      _updateDonut('error');
    } else if (err.code === 'no-key'){
      w.inProgress = false;
      _stopQueue();
    } else {
      w.retries = 0;
      w.inProgress = false;
      w.timer   = setTimeout(() => _processNext(w), RATE_MS);
    }
  }
}

function _stopQueue(){
  _running = false; _paused = false;
  _releaseIaLock();
  _workers.forEach(w => {
    w.current = null;
    if (w.timer){ clearTimeout(w.timer); w.timer = null; }
    if (w.flashTimer){ clearTimeout(w.flashTimer); w.flashTimer = null; }
  });
  _updateDonut();
  _updateModalLive();
  _updateToolbarBtn();
}

function _resumeWorkers(){
  _running = true; _paused = false;
  _showDonut();
  _updateToolbarBtn();
  _updateModalLive();
  let off = 0;
  _workers
    .filter(w => !w.noKey && w.keySlot < _activeKeyCount && !(w.dailyFlash && w.dailyLite))
    .forEach(w => {
      w.retries = 0;
      if (w.daily && w.dailyUntil && Date.now() < w.dailyUntil) return;
      if (w.dailyFlash && !w.dailyLite) w.model = 'lite';
      else { w.daily = false; w.dailyUntil = 0; w.state = 'idle'; w.model = 'flash'; }
      w.timer = setTimeout(() => _processNext(w), off);
      off += 300;
    });
}

function _doFinish(){
  _running = false; _paused = false;
  _phase = 0;
  _releaseIaLock();
  _workers.forEach(w => { w.current = null; });
  _updateDonut('done');
  _updateModalLive();
  _updateToolbarBtn();
  toast(`✦ ${(window.T||[]).filter(t=>t.gai).length} faixas classificadas pela IA`);
  setTimeout(()=>{ if (!_modalOpen) _hideDonut(); }, 6000);
}

function _finish(){
  _workers.forEach(w => { w.current = null; });
  /* fase 2 → fase 3: refina Lite se houver */
  if (_phase === 2){
    _buildQueuePhase3();
    if (_queue.length > 0){
      _phase = 3;
      _updateModalLive();
      _resumeWorkers();
      return;
    }
  }
  _doFinish();
}

/* normalização para lookup no banco (mesma que api/genres.js) */
function _normStrBanco(s){
  return String(s).toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ').trim();
}

/* ---- Fase 1: busca no banco compartilhado ---- */
async function _runPhase1(){
  const T = window.T || [];
  const needsCheck = T.filter(t => !t.gai || t.gaiModel === 'lite');
  if (!needsCheck.length) return;

  _phase = 1;
  _showDonut();
  _updateModalLive();

  /* caminho principal: GenerosBanco (funciona local E remoto) */
  if (typeof window.GenerosBanco !== 'undefined') {
    let totalFlash = 0, totalLiteNovo = 0, totalLiteJaTinha = 0, totalNone = 0;
    try {
      const bankMap = await window.GenerosBanco.fetchFromBank(needsCheck);
      for (const t of needsCheck){
        const key   = _normStrBanco(t.artist) + '|' + _normStrBanco(t.title);
        const entry = bankMap.get(key);
        if (!entry || !entry.genres || !entry.genres.length){ totalNone++; continue; }
        const model = entry.model || 'flash';
        if (model === 'flash'){
          _applyResult(t, entry.genres, 'flash');
          _cache[_ck(t.artist, t.title)] = { genres: entry.genres, model: 'flash', at: Date.now(), fromBank: true };
          t.gaiFromBank = true;
          totalFlash++;
        } else if (!t.gai || (Array.isArray(t.gai_pct) && entry.genres.length > t.gai_pct.length)){
          _applyResult(t, entry.genres, 'lite');
          _cache[_ck(t.artist, t.title)] = { genres: entry.genres, model: 'lite', at: Date.now(), fromBank: true };
          t.gaiFromBank = true;
          totalLiteNovo++;
        } else {
          totalLiteJaTinha++;
        }
      }
    } catch(e){
      console.warn('[gemini fase1] GenerosBanco error:', e.message || e);
    }
    _saveCache();
    console.log(`[gemini fase1] banco: flash=${totalFlash} lite_novo=${totalLiteNovo} lite_ja_tinha=${totalLiteJaTinha} nada=${totalNone}`);
    return;
  }

  /* fallback: proxy cacheOnly (comportamento original) */
  if (!_useProxy()) return;
  const BATCH = 100;
  let totalFlash = 0, totalLiteNovo = 0, totalLiteJaTinha = 0, totalNone = 0;
  for (let i = 0; i < needsCheck.length; i += BATCH){
    const chunk = needsCheck.slice(i, i + BATCH);
    const batchInput = chunk.map((t, j) => ({id:`t${j}`, artist:t.artist, title:t.title}));
    try {
      const { resultsMap, trackModels } = await classifyApiBatch(batchInput, undefined, 'flash', true);
      for (let j = 0; j < chunk.length; j++){
        const t = chunk[j];
        const id = `t${j}`;
        const pairs = resultsMap[id];
        if (!pairs || !pairs.length){ totalNone++; continue; }
        const model = (trackModels && trackModels[id]) || 'flash';
        if (model === 'flash'){
          _applyResult(t, pairs, 'flash');
          totalFlash++;
        } else if (!t.gai){
          _applyResult(t, pairs, 'lite');
          totalLiteNovo++;
        } else {
          totalLiteJaTinha++;
        }
      }
    } catch(e){
      if (e.code === 'restricted' || e.code === 'unauthorized') return;
      console.warn('[gemini fase1] lote error:', e.code || e.message);
    }
  }
  _saveCache();
  console.log(`[gemini fase1] proxy: flash=${totalFlash} lite_novo=${totalLiteNovo} lite_ja_tinha=${totalLiteJaTinha} nada=${totalNone}`);
}

/* ---- Consulta automática ao banco (sem IA, sem alterar _phase) ---- */
const _BANK_RECHECK_MS = 2 * 60 * 60 * 1000; // 2 horas
async function _runBankAutoQuery(){
  if (typeof window.GenerosBanco === 'undefined') return;
  if (window.STORE === null) return; // sem dados do usuário — não consultar gêneros das 358 de exemplo
  const T = window.T || [];
  const candidatos = T.filter(t =>
    !t.gaiManual &&
    t.gaiModel !== 'flash' &&
    (() => {
      const key = _normStrBanco(t.artist) + '|' + _normStrBanco(t.title);
      const checkedAt = _bankCheckedAt.get(key);
      return !checkedAt || (Date.now() - checkedAt) >= _BANK_RECHECK_MS;
    })()
  );
  if (!candidatos.length) return;
  let totalFlash = 0, totalLiteNovo = 0;
  try {
    const bankMap = await window.GenerosBanco.fetchFromBank(candidatos);
    for (const t of candidatos){
      const key   = _normStrBanco(t.artist) + '|' + _normStrBanco(t.title);
      const entry = bankMap.get(key);
      if (!entry || !entry.genres || !entry.genres.length){
        _bankCheckedAt.set(key, Date.now()); // banco alcançável mas não tem esta faixa
        continue;
      }
      const model = entry.model || 'flash';
      if (model === 'flash'){
        _applyResult(t, entry.genres, 'flash');
        _cache[_ck(t.artist, t.title)] = { genres: entry.genres, model: 'flash', at: Date.now(), fromBank: true };
        t.gaiFromBank = true;
        totalFlash++;
      } else if (!t.gai || (Array.isArray(t.gai_pct) && entry.genres.length > t.gai_pct.length)){
        // aceita Lite do banco se faixa não tem gênero OU se o novo tem mais subgêneros (mais específico)
        _applyResult(t, entry.genres, 'lite');
        _cache[_ck(t.artist, t.title)] = { genres: entry.genres, model: 'lite', at: Date.now(), fromBank: true };
        t.gaiFromBank = true;
        totalLiteNovo++;
      }
    }
  } catch(e){
    console.warn('[gemini banco-auto] erro:', e.message || e);
    window._bancoStatus = 'offline';
    return;
  }
  window._bancoStatus = 'ok';
  _saveCache();
  if (totalFlash + totalLiteNovo === 0 && bankMap.size > 0){
    console.warn('[Dashbeat] banco retornou', bankMap.size, 'entradas mas nenhuma foi aplicada — verificar normalização de chave');
  }
  if (totalFlash + totalLiteNovo > 0){
    console.log(`[gemini banco-auto] flash=${totalFlash} lite_novo=${totalLiteNovo}`);
    window.dispatchEvent(new Event('fx:refresh'));
    try { if (typeof cardRender === 'function') cardRender('genres'); } catch(e) {}
  }
  /* 2c: enviar ao banco os gêneros Flash locais que o banco ainda não tem (uma vez, em segundo plano) */
  if (window.BancoQueue) {
    const toQueue = (window.T || []).filter(t =>
      t.gai_pct && t.gaiModel === 'flash' && !t.gaiManual && !t.gaiFromBank
    ).map(t => ({
      artist: t.artist, title: t.title, genres: t.gai_pct, model: 'flash', at: t.gaiAt || 0
    }));
    if (toQueue.length) window.BancoQueue.add(toQueue);
  }
}

/* ---- legado: envia ao banco gêneros já classificados, uma vez por dispositivo ---- */
const _LEGACY_SYNC_KEY = 'catalogo-musical:banco-sync-done';
async function _legacySyncBank(){
  // Nota: fetchFromBank funciona em localhost E produção (BANCO_URL direto).
  // Só bloquear o envio via BancoQueue em localhost (para não poluir o banco com testes).
  if (localStorage.getItem(_LEGACY_SYNC_KEY)) return;
  // aguardar window.T (pode não estar pronto ainda — máx 15 s)
  let _twait = 0;
  while ((!window.T || !window.T.length) && _twait < 30){
    await new Promise(r => setTimeout(r, 500));
    _twait++;
  }
  // aguardar BancoQueue e GenerosBanco (máx 10 s)
  let _attempts = 0;
  while ((typeof window.BancoQueue === 'undefined' || typeof window.GenerosBanco === 'undefined') && _attempts < 20){
    await new Promise(r => setTimeout(r, 500));
    _attempts++;
  }
  if (typeof window.BancoQueue === 'undefined' || typeof window.GenerosBanco === 'undefined') {
    console.warn('[gemini legacy-sync] BancoQueue/GenerosBanco indisponível após espera');
    return;
  }
  try {
    const _T = window.T || [];
    const candidates = _T.filter(t => t.gai_pct?.length);
    if (!candidates.length){ localStorage.setItem(_LEGACY_SYNC_KEY, String(Date.now())); return; }
    // comparar com banco para saber quais já existem
    const bankMap = await window.GenerosBanco.fetchFromBank(candidates);
    if (!bankMap) { console.warn('[gemini legacy-sync] servidor falhou, tentará amanhã'); return; }
    // aplicar gaiFromBank=true nos que existem no banco
    let applied = 0;
    for (const t of candidates){
      const key = (t.artist + '|' + t.title).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ').trim();
      if (bankMap.get(key)){
        if (!t.gaiFromBank){ t.gaiFromBank = true; const ce = _cache[_ck(t.artist,t.title)]; if (ce) ce.fromBank = true; applied++; }
      }
    }
    if (applied > 0){ _saveCache(); window.dispatchEvent(new Event('fx:refresh')); }
    // enviar ao banco os que faltam — só em produção, para não poluir banco com dados locais
    if (_useProxy()){
      const toSend = candidates
        .filter(t => !t.gaiFromBank && t.gaiModel === 'flash' && !t.gaiManual)
        .map(t => ({ artist: t.artist, title: t.title, genres: t.gai_pct, model: 'flash', at: t.gaiAt || 0 }));
      if (toSend.length) window.BancoQueue.add(toSend);
    }
    localStorage.setItem(_LEGACY_SYNC_KEY, String(Date.now()));
    console.log(`[gemini legacy-sync] banco=${applied} concluído`);
  } catch(e) { console.warn('[gemini legacy-sync] erro:', e); }
}

async function _waitBankThenAutoQuery(attempts){
  const T = window.T || [];
  if (T.length > 0){
    await _runBankAutoQuery();
    _legacySyncBank();
  } else if (attempts > 0){
    setTimeout(() => _waitBankThenAutoQuery(attempts - 1), 1000);
  }
}

/* debounce: ouve fx:refresh para re-consultar banco quando playlist muda */
window.addEventListener('fx:refresh', () => {
  clearTimeout(_bankAutoDebounce);
  _bankAutoDebounce = setTimeout(_runBankAutoQuery, 500);
  /* legacy-sync: roda uma vez por dispositivo para marcar origem dos gêneros antigos.
     Agendado com 2000ms (depois que _runBankAutoQuery terminar) para não competir. */
  if (!localStorage.getItem(_LEGACY_SYNC_KEY)){
    clearTimeout(_legacySyncDebounce);
    _legacySyncDebounce = setTimeout(_legacySyncBank, 2000);
  }
});

function startQueue(){
  if (_running && !_paused) return;
  if (!_useProxy() && !getKey()){ showKeyModal(()=>startQueue()); return; }
  /* tab lock: só uma aba classifica por vez */
  if (!_paused && !_acquireIaLock()){ toast('Classificação já em andamento em outra aba'); return; }
  _phase = 2;
  _buildQueuePhase2();
  _buildDoneFromCache();
  if (!_queue.length){
    /* nenhuma faixa nova — tenta refino se houver Lite */
    _buildQueuePhase3();
    if (!_queue.length){ _releaseIaLock(); toast('Todas as faixas já estão classificadas'); return; }
    _phase = 3;
  }
  _sessionCount = 0;
  window._geminiBlocked = false;
  _startLockRenew();
  _running = true; _paused = false;
  _workers.forEach(w => {
    w.retries = 0;
    if (w.noKey) return;
    /* ambos daily e ainda válidos: mantém bloqueado */
    if (w.daily && w.dailyUntil && Date.now() < w.dailyUntil) return;
    /* flash daily mas lite disponível: mantém modelo lite */
    if (w.dailyFlash && !w.dailyLite){ w.model = 'lite'; return; }
    w.daily = false; w.dailyUntil = 0; w.state = 'idle'; w.model = 'flash';
  });
  _showDonut();
  _updateToolbarBtn();
  _updateModalLive();
  /* inicia workers ativos (_activeKeyCount) que não estejam com AMBOS os modelos esgotados */
  let off = 0;
  _workers
    .filter(w => !w.noKey && w.keySlot < _activeKeyCount && !(w.dailyFlash && w.dailyLite))
    .forEach(w => { w.timer = setTimeout(() => _processNext(w), off); off += 300; });
}

function pauseQueue(){
  if (!_running) return;
  _paused = true;
  _workers.forEach(w => { if (w.timer){ clearTimeout(w.timer); w.timer = null; } });
  _updateDonut();
  _updateModalLive();
  _updateToolbarBtn();
}

function resumeQueue(){
  if (!_running || !_paused) return;
  _paused = false;
  _sessionCount = 0;
  _renewIaLock();
  _startLockRenew();
  _workers.forEach(w => { w.retries = 0; });
  _updateToolbarBtn();
  let off = 0;
  _workers.filter(w => !w.daily && !w.noKey && w.keySlot < _activeKeyCount)
    .forEach(w => { w.timer = setTimeout(() => _processNext(w), off); off += 300; });
}

/* ================================================================
   DONUT WIDGET (canto inferior direito)
   ================================================================ */
let _donutEl = null;
let _donutState = 'idle'; // idle | running | limit | daily | done | error

function _createDonut(){
  if (_donutEl) return;
  _donutEl = document.createElement('div');
  _donutEl.id = 'gm-donut';
  _donutEl.title = 'Classificação de gênero por IA — clique para ver detalhes';
  _donutEl.addEventListener('click', openQueueModal);
  document.body.appendChild(_donutEl);
}

function _showDonut(){ _createDonut(); _donutEl.classList.add('visible'); _updateDonut(); }
function _hideDonut(){ if (_donutEl) _donutEl.classList.remove('visible'); }

function _updateDonut(state){
  if (!_donutEl) return;
  if (state) _donutState = state;

  const all  = (window.T || []).length;
  const done = (window.T || []).filter(t => t.gai).length;
  const pct  = all ? Math.round((done / all) * 100) : 0;

  /* SVG donut: circunferência ≈ 100 com r=15.9 */
  const C = 99.9;
  const dash = (pct / 100) * C;
  const color = _donutState === 'done'  ? 'hsl(var(--h),65%,52%)'
              : _donutState === 'limit'  ? 'hsl(40,80%,55%)'
              : _donutState === 'daily'  ? 'hsl(0,70%,55%)'
              : _donutState === 'error'  ? 'hsl(0,70%,55%)'
              : 'hsl(var(--h),65%,52%)';

  const busy  = _anyCurrent().length;
  const icon  = _donutState === 'done'  ? '✓'
             : _donutState === 'daily'  ? '🚫'
             : _paused                  ? '⏸'
             : _donutState === 'limit'  ? '⏳'
             : `${pct}%`;

  _donutEl.innerHTML = `
    <svg viewBox="0 0 36 36" aria-hidden="true">
      <circle cx="18" cy="18" r="15.9" fill="none" stroke="hsla(var(--h),30%,40%,.3)" stroke-width="3"/>
      <circle cx="18" cy="18" r="15.9" fill="none" stroke="${color}" stroke-width="3"
        stroke-dasharray="${dash.toFixed(1)} ${C}" stroke-linecap="round"
        style="transform:rotate(-90deg);transform-origin:center;transition:stroke-dasharray .6s"/>
    </svg>
    <span class="gm-donut-label">${icon}</span>`;

  _donutEl.classList.toggle('gm-donut-spin', _running && !_paused && _donutState !== 'limit' && _donutState !== 'daily' && busy > 0);
  _donutEl.classList.toggle('gm-donut-done', _donutState === 'done');
}

/* ================================================================
   MODAL EM TEMPO REAL
   ================================================================ */
let _modalOpen = false;
let _modalBody = null;
let _lastFlashId = null;
let _modalTickInterval = null;
let _modalLastSnap = '';

/* captura o que muda estruturalmente no modal (listas, estados) */
function _modalSnap(){
  return [
    (window.T||[]).filter(t=>t.gai).length, _queue.length,
    _workers.reduce((s, w) => s + (w.batchTracks?.length || 0), 0),
    _donutState, _running ? 1 : 0, _paused ? 1 : 0, _phase,
    _workers.map(w => `${w.keySlot}:${w.state}`).join(',')
  ].join('|');
}

/* atualiza só os textos de countdown sem recriar listas nem spinners */
function _updateModalCountdowns(){
  if (!_modalBody) return;

  for (const w of _workers){
    const dynEl = _modalBody.querySelector(`[data-slot="${w.keySlot}"] .gm-chip-dyn`);
    if (!dynEl) continue;
    if (w.state === 'limit'){
      const s = w.limitUntil ? Math.max(0, Math.ceil((w.limitUntil - Date.now()) / 1000)) : 0;
      dynEl.textContent = s > 0 ? `⏳ ${s}s` : '⏳';
      const chip = _modalBody.querySelector(`[data-slot="${w.keySlot}"]`);
      if (chip) chip.title = `${chip.querySelector('.gm-key-name')?.textContent || ''} ${s > 0 ? `Aguardando ${s}s` : 'Aguardando'}`;
    } else if (w.state === 'daily'){
      const retryAt = w.nextRetryFlash || w.nextRetry;
      dynEl.textContent = _chipResetLbl(retryAt);
      const chip = _modalBody.querySelector(`[data-slot="${w.keySlot}"]`);
      if (chip) chip.title = `${chip.querySelector('.gm-key-name')?.textContent || ''} ${_chipResetTip(retryAt)}`;
    }
  }

  const etaEl = _modalBody.querySelector('.gm-modal-eta');
  if (etaEl){
    if (etaEl.classList.contains('gm-modal-eta-daily')){
      const w0 = _workers.find(w => w.nextRetry && w.keySlot < _activeKeyCount);
      const m  = w0 ? Math.max(0, Math.ceil((w0.nextRetry - Date.now()) / 60000)) : null;
      etaEl.textContent = `⏳ Sem cota — tentando de novo em ${m != null ? m + 'min' : _resetTimeStr()} (zera de vez às ${_resetTimeStr()})`;
    } else if (_running && !_paused){
      const ab  = _workers.flatMap(w => w.batchTracks || []);
      const rem = Math.ceil((_queue.length + ab.length) / BATCH_SIZE);
      etaEl.textContent = `Estimativa: ~${Math.ceil(rem * _avgBatchMs / 60000)} min (${rem} lotes)`;
    }
  }

}

/* ticker: rebuild completo só quando algo estrutural muda; countdown parcial no resto */
function _tickModal(){
  if (!_modalOpen || !_modalBody) return;
  const snap = _modalSnap();
  if (snap !== _modalLastSnap){ _modalLastSnap = snap; _updateModalLive(); }
  else _updateModalCountdowns();
}

function openQueueModal(){
  if (_modalOpen) return;
  _modalOpen = true;

  _modalBody = document.createElement('div');
  _modalBody.className = 'gm-modal-body';
  /* impede que scrollfx.js e o handler do modal capturem wheel das colunas */
  _modalBody.addEventListener('wheel', e => {
    if (e.target.closest('.gm-modal-col-scroll-queue,.gm-modal-col-scroll-done')) e.stopPropagation();
  }, { passive: true });
  _updateModalLive();

  _modalTickInterval = setInterval(_tickModal, 1000);
  openModal({title:'✦ Classificação por IA', body: _modalBody, size:'lg', onClose:()=>{
    _modalOpen = false; _modalBody = null;
    clearInterval(_modalTickInterval); _modalTickInterval = null;
  }});
}


function _updateModalLive(){
  if (!_modalBody) return;

  const all  = (window.T || []).length;
  const doneN = (window.T || []).filter(t => t.gai).length;
  const pct  = all ? Math.round((doneN / all) * 100) : 0;

  /* tracks do lote em andamento (de todos os workers ativos) */
  const activeBatchTracks = _workers.flatMap(w => w.batchTracks || []);
  /* para display: só faixas sem gênero (reclassify fica oculto na UI) */
  const displayBatchTracks = activeBatchTracks.filter(t => !t._reclassify);
  const displayQueue       = _queue.filter(t => !t._reclassify);
  const hasQueueDisplay    = displayBatchTracks.length > 0 || displayQueue.length > 0;
  /* só conta workers ativos (_activeKeyCount) não em daily/limit/noKey */
  const activeWorkers = _workers.filter(w =>
    !w.daily && !w.noKey && w.state !== 'limit' && w.keySlot < _activeKeyCount
  ).length;

  /* chips de estado por chave — formato compacto, texto completo no title */
  const _visibleW = _workers.filter(w => w.seen && !w.noKey);
  const keysHtml = _visibleW.length
    ? '<div class="gm-modal-keys">' + _visibleW.map(w => {
        let lbl, tip, cls;
        const isReserve = w.keySlot >= _activeKeyCount;
        const kl = w.keyNum ? `key${w.keyNum}` : `key${w.keySlot + 1}`;
        if (_donutState === 'done'){
          lbl = '✅'; tip = 'Concluído'; cls = 'gm-key-done';
        } else if (isReserve){
          lbl = '📦'; tip = 'Reserva'; cls = 'gm-key-idle';
        } else if (!_running){
          lbl = '⏹'; tip = 'Parado'; cls = 'gm-key-idle';
        } else if (_paused){
          lbl = '⏸'; tip = 'Pausado'; cls = 'gm-key-paused';
        } else if (w.state === 'active'){
          const ml = w.model === 'lite' ? 'Lite' : 'Flash';
          const bl = w.batchCurrent > 1 ? ` (${w.batchCurrent})` : '';
          lbl = `🟢 ${ml}`; tip = `Buscando${bl} · ${ml}`; cls = 'gm-key-active';
        } else if (w.state === 'limit'){
          const s = w.limitUntil ? Math.max(0, Math.ceil((w.limitUntil - Date.now()) / 1000)) : 0;
          lbl = s > 0 ? `⏳ ${s}s` : '⏳'; tip = s > 0 ? `Aguardando ${s}s` : 'Aguardando'; cls = 'gm-key-limit';
        } else if (w.state === 'daily'){
          const retryAt = w.nextRetryFlash || w.nextRetry;
          lbl = _chipResetLbl(retryAt); tip = _chipResetTip(retryAt); cls = 'gm-key-daily';
        } else {
          lbl = '⏸'; tip = 'Aguardando'; cls = 'gm-key-paused';
        }
        return `<span class="gm-key-chip ${cls}" data-slot="${w.keySlot}" title="${kl} ${tip}"><span class="gm-key-name">${kl}</span> <span class="gm-chip-dyn">${lbl}</span></span>`;
      }).join('') + '</div>'
    : `<div class="gm-modal-status">${!_running ? 'Parado' : _paused ? 'Pausado' : 'Iniciando...'}</div>`;

  /* chips de um resultado — formato "55% Thrash Metal" */
  const chipsHtml = pairs => (pairs || []).map(([g, p]) =>
    `<span class="fl-genre-chip fl-genre-ai">${p ? `<b>${p}%</b> ` : ''}${_e(g)}</span>`
  ).join('');

  /* flash na faixa mais recente se acabou de ser classificada */
  const _newDone = _done.length > 0 && _done[0].t !== _lastFlashId;
  if (_newDone) _lastFlashId = _done[0]?.t ?? null;


  /* preserva scroll de cada coluna antes de substituir o HTML */
  const _qSc = _modalBody.querySelector('.gm-modal-col-scroll-queue')?.scrollTop || 0;
  const _dSc = _modalBody.querySelector('.gm-modal-col-scroll-done')?.scrollTop  || 0;

  /* lote em andamento aparece no topo da fila com spinner (só faixas sem gênero) */
  const batchItems = displayBatchTracks.map(t =>
    `<div class="gm-ml-row gm-ml-pending gm-ml-in-batch">
      <span class="gm-ml-spinner"></span>
      <span class="gm-ml-info"><b>${_e(t.title)}</b> <span>${_e(t.artist)}</span></span>
    </div>`
  ).join('');
  /* tracks ainda na fila (numeradas após o lote, só faixas sem gênero) */
  const queueItems = displayQueue.map((t, i) =>
    `<div class="gm-ml-row gm-ml-pending">
      <span class="gm-ml-num">${displayBatchTracks.length + i + 1}</span>
      <span class="gm-ml-info"><b>${_e(t.title)}</b> <span>${_e(t.artist)}</span></span>
    </div>`
  ).join('');
  const allNextItems = batchItems + queueItems;

  /* lista completa de classificadas: Flash primeiro (at desc), depois Lite (at desc); at:0 no fim do grupo */
  const _sortByAt = (a, b) => (!a.gaiAt && !b.gaiAt) ? 0 : !b.gaiAt ? -1 : !a.gaiAt ? 1 : b.gaiAt - a.gaiAt;
  const _allT = window.T || [];
  const _flashDone = _allT.filter(t => t.gai_pct?.length && (t.gaiModel || 'flash') !== 'lite').sort(_sortByAt);
  const _liteDone  = _allT.filter(t => t.gai_pct?.length && t.gaiModel === 'lite').sort(_sortByAt);
  const _filteredDone = _doneFilter === 'flash' ? _flashDone
                      : _doneFilter === 'lite'  ? _liteDone
                      : [..._flashDone, ..._liteDone];

  const allDoneItems = _filteredDone.map((t, i) =>
    `<div class="gm-ml-row gm-ml-done${i === 0 && _newDone ? ' gm-ml-flash' : ''}">
      <span class="gm-ml-num">#${t.n}</span>
      <div class="gm-ml-row-content">
        <div class="gm-ml-info"><b title="${_e(t.title)}">${_e(t.title)}</b><span>${_e(t.artist)}</span>${t.gaiModel === 'lite' ? ' <span class="gm-lite-badge">lite</span>' : ''}</div>
        <div class="fl-genre-row">${chipsHtml(t.gai_pct)}</div>
      </div>
    </div>`
  ).join('');

  _modalBody.innerHTML = `
    ${_isLocalEnv() ? `<div class="gm-modal-local-warn">⚠️ Ambiente local — usa as mesmas chaves do site publicado.</div>` : ''}
    <div class="gm-modal-stats">
      <div class="gm-modal-donut-wrap">
        <svg viewBox="0 0 36 36" width="64" height="64">
          <circle cx="18" cy="18" r="15.9" fill="none" stroke="hsla(var(--h),30%,40%,.3)" stroke-width="3"/>
          <circle cx="18" cy="18" r="15.9" fill="none" stroke="hsl(var(--h),65%,52%)" stroke-width="3"
            stroke-dasharray="${((pct/100)*99.9).toFixed(1)} 99.9" stroke-linecap="round"
            style="transform:rotate(-90deg);transform-origin:center"/>
        </svg>
        <span class="gm-modal-pct">${pct}%</span>
      </div>
      <div class="gm-modal-info">
        ${keysHtml}
        ${_phase > 0 && _phase < 3 ? `<div class="gm-modal-lite-info">${['','Buscando no banco…','Classificando novas…'][_phase]||''}</div>` : ''}
        <div class="gm-modal-counts">${doneN} de ${all} faixas classificadas</div>
        ${(()=>{
          const bancoN = (window.T||[]).filter(t => t.gaiFromBank).length;
          const iaN    = (window.T||[]).filter(t => t.gai && !t.gaiFromBank).length;
          const faltamN = all - doneN;
          return (bancoN || iaN)
            ? `<div class="gm-modal-banco-stats">${bancoN} do banco · ${iaN} da IA · faltam ${faltamN}</div>`
            : '';
        })()}
        ${(()=>{
          const liteN = (window.T||[]).filter(t => t.gaiModel === 'lite').length;
          if (!liteN) return '';
          if (_phase === 3){
            const activeWs = _workers.filter(w => !w.noKey && w.keySlot < _activeKeyCount);
            const allFlashBlocked = activeWs.length > 0 && activeWs.every(w => w.dailyFlash || w.daily);
            if (allFlashBlocked) {
              const times = activeWs.map(w => w.dailyUntilFlash || w.dailyUntil || 0).filter(t => t > Date.now());
              const nextReset = times.length ? Math.min(...times) : 0;
              const hhmm = nextReset > Date.now()
                ? new Date(nextReset).toLocaleTimeString('pt-BR',{timeZone:'America/Sao_Paulo',hour:'2-digit',minute:'2-digit'})
                : _resetTimeStr().replace(' BRT','');
              return `<div class="gm-modal-lite-info">${liteN} pelo Lite · Refino aguardando cota do Flash (volta às ${hhmm})</div>`;
            }
            return `<div class="gm-modal-lite-info">${liteN} pelo Lite · Refinando com Flash…</div>`;
          }
          return `<div class="gm-modal-lite-info">${liteN} pelo Lite · serão refinadas pelo Flash</div>`;
        })()}
        ${all - doneN > 0
          ? _workers.filter(w => !w.noKey && w.keySlot < _activeKeyCount).every(w => w.daily)
            ? `<div class="gm-modal-eta gm-modal-eta-daily">⏳ Sem cota — tentando de novo em ${_workers.find(w => w.nextRetry) ? Math.max(0, Math.ceil((_workers.find(w => w.nextRetry).nextRetry - Date.now()) / 60000)) + 'min' : _resetTimeStr()} (zera de vez às ${_resetTimeStr()})</div>`
            : _running && !_paused && activeWorkers > 0
              ? (()=>{ const rem = Math.ceil((_queue.length + activeBatchTracks.length) / BATCH_SIZE);
                       return `<div class="gm-modal-eta">Estimativa: ~${Math.ceil(rem * _avgBatchMs / 60000)} min (${rem} lotes)</div>`; })()
              : ''
          : ''}
      </div>
    </div>
    ${_running && !_paused && displayBatchTracks.length > 0
      ? `<div class="gm-ml-row gm-ml-current-hint"><span class="gm-ml-spinner"></span><span>Buscando lote de ${displayBatchTracks.length}</span></div>`
      : ''}
    <div class="gm-modal-cols${hasQueueDisplay ? '' : ' gm-modal-cols-single'}">
      ${hasQueueDisplay ? `
      <div class="gm-modal-col">
        <div class="gm-ml-section">Na fila (${displayBatchTracks.length + displayQueue.length})</div>
        <div class="gm-modal-col-scroll-queue">
          ${allNextItems || '<div class="gm-ml-more">Fila vazia</div>'}
        </div>
      </div>` : ''}
      <div class="gm-modal-col">
        <div class="gm-ml-section-row">
          <span>Classificadas (${doneN})</span>
          <div class="gm-done-filter">
            <button class="gm-done-filter-btn${_doneFilter==='all'?' active':''}" onclick="_gmSetDoneFilter('all')">Todas</button>
            <button class="gm-done-filter-btn${_doneFilter==='flash'?' active':''}" onclick="_gmSetDoneFilter('flash')">Flash</button>
            <button class="gm-done-filter-btn${_doneFilter==='lite'?' active':''}" onclick="_gmSetDoneFilter('lite')">Lite</button>
          </div>
        </div>
        <div class="gm-modal-col-scroll-done">
          ${allDoneItems || '<div class="gm-ml-more">Nenhuma ainda</div>'}
        </div>
      </div>
    </div>
    <p class="gm-modal-share-note">Os gêneros encontrados são compartilhados de forma anônima com quem usa o Dashbeat.</p>`;

  /* restaura scroll */
  const qEl = _modalBody.querySelector('.gm-modal-col-scroll-queue');
  const dEl = _modalBody.querySelector('.gm-modal-col-scroll-done');
  if (qEl) qEl.scrollTop = _qSc;
  if (dEl) dEl.scrollTop = _dSc;

  /* registra snapshot para o ticker evitar rebuild desnecessário */
  _modalLastSnap = _modalSnap();

}

/* ================================================================
   TOOLBAR BUTTON
   ================================================================ */
function _updateToolbarBtn(){
  const btn = document.getElementById('dt-gemini'); if (!btn) return;
  const icon = `<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8Z" fill="currentColor" fill-rule="evenodd"/><path d="M8 4.5v4l2.5 1.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`;
  if (_running && !_paused){
    const all = (window.T||[]).length;
    btn.innerHTML = `${icon}<span>IA ${(window.T||[]).filter(t=>t.gai).length}/${all}</span>`;
  } else {
    btn.innerHTML = `${icon}<span>Gênero IA</span>`;
  }
}

/* ================================================================
   MODAL DE CHAVE
   ================================================================ */
function showKeyModal(onSave){
  const foot = document.createElement('div'); foot.className = 'mfrow';
  foot.innerHTML =
    `<a href="https://ai.google.dev" target="_blank" rel="noopener" class="gbtn" style="text-decoration:none">Obter chave grátis ↗</a>` +
    `<span class="sp"></span>` +
    `<button class="gbtn" type="button" data-c>Cancelar</button>` +
    `<button class="pbtn" type="button" data-o>Salvar</button>`;
  const body = document.createElement('div');
  body.innerHTML =
    `<p style="margin:0 0 12px">O <strong>Gemini Flash</strong> classifica gêneros por faixa — não por artista. Gratuito, sem cartão de crédito.</p>` +
    `<input type="text" id="gm-key-inp" class="txt-inp" placeholder="AIzaSy…" autocomplete="off" spellcheck="false" style="width:100%">`;
  const md = openModal({title:'Chave do Gemini', body, foot, size:'sm', onClose:()=>{}});
  setTimeout(()=>{ const i = body.querySelector('#gm-key-inp'); if(i) i.focus(); }, 80);
  foot.querySelector('[data-c]').addEventListener('click', ()=>md.close());
  foot.querySelector('[data-o]').addEventListener('click', ()=>{
    const k = (body.querySelector('#gm-key-inp').value||'').trim();
    if (!k){ toast('Cole a chave antes de salvar'); return; }
    saveKey(k); md.close(); if (onSave) onSave();
  });
}

/* ================================================================
   INICIALIZAÇÃO
   ================================================================ */
/* busca contagem de chaves no servidor e pré-marca workers — chips aparecem imediatamente */
async function _prefetchKeyCount(){
  if (!_useProxy()){
    /* modo dev: keyNum desconhecido; aplica daily state com keyNum=0 (sem match — ok) */
    _applyDailyState(); _rescheduleDailyTimers(); return;
  }
  try {
    const r = await fetch(PROXY_URL.replace('/classify', '/keys'));
    if (r.ok){
      const { count, order } = await r.json();
      for (let i = 0; i < Math.min(count, MAX_WORKERS); i++){
        _workers[i].seen   = true;
        _workers[i].keyNum = Array.isArray(order) ? (order[i] ?? 0) : 0;
      }
      for (let i = count; i < MAX_WORKERS; i++) { _workers[i].noKey = true; _workers[i].daily = true; }
    }
  } catch(e) {}
  /* aplica daily state agora que keyNum está preenchido */
  _applyDailyState();
  _rescheduleDailyTimers();
  _updateModalLive();
}

let _statsRefreshTimer = null;
function _scheduleStatsRefresh(){
  if (_statsRefreshTimer) clearTimeout(_statsRefreshTimer);
  _statsRefreshTimer = setTimeout(() => {
    _statsRefreshTimer = null;
    if (typeof _recomputeStats === 'function') _recomputeStats();
    if (typeof _refreshViews === 'function') _refreshViews();
    else if (typeof render === 'function') render();
  }, 2000);
}

async function _waitCatalogThenStart(attempts){
  if (window.STORE === null) return; // sem dados do usuário — não classificar as 358 de exemplo
  const T = window.T || [];
  if (T.length === 0){
    if (attempts > 0) setTimeout(() => _waitCatalogThenStart(attempts - 1), 1000);
    return;
  }
  hydrate();
  _buildDoneFromCache();
  _scheduleStatsRefresh();
  /* Fase 1: busca no banco (cacheOnly, sem chamar Gemini) */
  try { await _runPhase1(); } catch(e) { console.warn('[gemini fase1] erro:', e); }
  _scheduleStatsRefresh();
  /* Fase 2: classifica faixas sem gênero */
  _phase = 2;
  _buildQueuePhase2();
  if (_queue.length === 0){
    /* nenhuma faixa nova → tenta fase 3 diretamente */
    _buildQueuePhase3();
    if (_queue.length > 0){
      /* tab lock antes de iniciar workers */
      if (!_acquireIaLock()) return; // outra aba já classifica
      _sessionCount = 0;
      window._geminiBlocked = false;
      _startLockRenew();
      _phase = 3;
      _resumeWorkers();
    } else {
      _phase = 0;
      _updateDonut('done');
      _updateModalLive();
    }
    return;
  }
  /* tab lock antes de iniciar workers */
  if (!_acquireIaLock()) return; // outra aba já classifica
  _sessionCount = 0;
  window._geminiBlocked = false;
  _startLockRenew();
  _resumeWorkers();
}

async function _init(){
  hydrate();

  /* botão na toolbar */
  const btn = document.getElementById('dt-gemini');
  if (btn){
    const icon = `<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8Z" fill="currentColor" fill-rule="evenodd"/><path d="M8 4.5v4l2.5 1.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`;
    btn.innerHTML = `${icon}<span>Gênero IA</span>`;
    btn.addEventListener('click', ()=>{
      if (_running){ openQueueModal(); }
      else { startQueue(); }
    });
  }

  /* hidrata + restaura estado em qualquer ambiente que tenha chave/proxy */
  if (_useProxy() || getKey()){
    _loadDailyState();         // lê localStorage → _pendingDailyState (não aplica ainda)
    await _prefetchKeyCount(); // define keyNum, aplica daily state, reagenda timers
  }
  /* consulta banco silenciosa — funciona local E produção, sem gating de proxy */
  _waitBankThenAutoQuery(20);
  /* auto-start só em produção — em dev/Live Server o usuário clica manualmente */
  if (_useProxy()){
    _waitCatalogThenStart(20);
  }
}

if (document.readyState !== 'loading') _init();
else document.addEventListener('DOMContentLoaded', _init, {once: true});

/* ================================================================
   EXPORTS
   ================================================================ */
window.geminiGetCached    = getCached;
window.geminiTrackGenres  = trackGenres;
window.geminiHydrate      = hydrate;
window.geminiGetKey       = getKey;
window.geminiSaveKey      = saveKey;
window.geminiClassify     = classifyApi;
window.geminiShowKeyModal = showKeyModal;
window.geminiStartQueue   = startQueue;
window.geminiPauseQueue   = pauseQueue;
window.geminiResumeQueue  = resumeQueue;
window.geminiOpenModal    = openQueueModal;
window._gmSetDoneFilter   = f => { _doneFilter = f; _updateModalLive(); };

/* expõe estado da fila para o card de gêneros em script.js */
window.geminiQueueStatus = function(){
  if (!_running && !_paused && _phase === 0) return null; // inativo
  const all  = (window.T || []).length;
  const done = (window.T || []).filter(t => t.gai).length;
  if (window._geminiBlocked) return { state: 'blocked' };
  const activeWs = _workers.filter(w => !w.noKey && w.keySlot < _activeKeyCount);
  const allDaily = activeWs.length > 0 && activeWs.every(w => w.daily);
  if (allDaily){
    const times = activeWs.map(w => w.dailyUntil || 0).filter(t => t > Date.now());
    const nextReset = times.length ? Math.min(...times) : 0;
    const hhmm = nextReset > Date.now()
      ? new Date(nextReset).toLocaleTimeString('pt-BR',{timeZone:'America/Sao_Paulo',hour:'2-digit',minute:'2-digit'})
      : _resetTimeStr().replace(' BRT','');
    return { state: 'daily', resetAt: hhmm };
  }
  if (_paused) return { state: 'paused', done, all };
  const flashOnly = activeWs.some(w => !w.dailyFlash) === false && activeWs.some(w => !w.dailyLite);
  if (_running && !_paused && _phase > 0){
    return { state: flashOnly ? 'lite' : 'running', done, all };
  }
  if (_phase === 0 && done === all && all > 0) return { state: 'done', done, all };
  return null;
};

})();
