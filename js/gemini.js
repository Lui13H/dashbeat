/* gemini.js — classificação de gênero por faixa via Gemini Flash API
   Prioridade de gênero: t.gai (IA por faixa) > t.ge (Spotify/outros por artista)
   Expõe: geminiGetCached, geminiTrackGenres, geminiHydrate, geminiGetKey,
           geminiSaveKey, geminiClassify, geminiShowKeyModal             */
(function(){
'use strict';

const KEY_STORE   = 'catalogo-musical:gemini-key';
const CACHE_STORE = 'catalogo-musical:gemini-genres';
const DIRECT_URL  = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent';
/* URL do proxy Vercel — quando definido, a chave NUNCA sai do servidor.
   Atualizar para a URL do projeto após fazer deploy no Vercel. */
const PROXY_URL   = 'https://dashbeat-smoky.vercel.app/api/classify';
/* usa proxy se disponível (produção), chamada direta só em dev local */
const _useProxy   = () => !!PROXY_URL && !location.hostname.includes('localhost') && !location.hostname.includes('127.0');

/* ---- cache ---- */
let _cache = {};
try { _cache = JSON.parse(localStorage.getItem(CACHE_STORE) || '{}'); } catch(e) {}
function _ck(artist, title){ return (artist + '|' + title).toLowerCase(); }
function _saveCache(){ try { localStorage.setItem(CACHE_STORE, JSON.stringify(_cache)); } catch(e){} }

/* ---- key ---- */
function getKey(){ return localStorage.getItem(KEY_STORE) || ''; }
function saveKey(k){ try { localStorage.setItem(KEY_STORE, (k||'').trim()); } catch(e){} }

/* ---- cache read ---- */
function getCached(artist, title){ return _cache[_ck(artist, title)] || null; }

/* ---- hydrate: aplica cache nos objetos de track globais ----
   t.gai     = string[] de nomes (usado em rows() e gráfico de gêneros)
   t.gai_pct = [[genre, pct|null],...] (usado na exibição dos chips com %) */
function hydrate(){
  const pools = [];
  if (window.T && window.T.length) pools.push(window.T);
  if (window.BY_PLAYLIST && window.BY_PLAYLIST !== window.T) pools.push(window.BY_PLAYLIST);
  for (const pool of pools){
    for (const t of pool){
      const pairs = getCached(t.artist, t.title);
      if (pairs){ t.gai = _pairsToNames(pairs); t.gai_pct = pairs; }
      else { delete t.gai; delete t.gai_pct; }
    }
  }
}

/* ---- API call ---- */
async function classifyApi(artist, title){
  const cached = getCached(artist, title);
  if (cached) return cached;

  let res;
  if (_useProxy()){
    /* MODO PROXY: browser envia só artista+título, chave fica no servidor Vercel */
    res = await fetch(PROXY_URL, {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({artist, title})
    });
  } else {
    /* MODO DIRETO: dev local — usa chave do localStorage */
    const key = getKey();
    if (!key) throw Object.assign(new Error('no-key'), {code:'no-key'});
    const prompt =
      `You are a music genre expert. Classify the song "${title}" by "${artist}". ` +
      `Return 2 to 5 specific music subgenres as a JSON array of objects with "genre" and "pct" ` +
      `(integer percentage, all pct summing to 100), ordered from most to least predominant. ` +
      `Return ONLY the JSON array, no explanations. ` +
      `Example: [{"genre":"Thrash Metal","pct":60},{"genre":"Heavy Metal","pct":25},{"genre":"Speed Metal","pct":15}]`;
    res = await fetch(`${DIRECT_URL}?key=${encodeURIComponent(key)}`, {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({
        contents: [{parts:[{text: prompt}]}],
        generationConfig: {temperature: 0.1, maxOutputTokens: 180}
      })
    });
  }

  if (res.status === 429){
    let geminiMsg = '';
    try { const d = await res.json(); geminiMsg = d.geminiMsg || d.error || ''; } catch(e){}
    throw Object.assign(new Error('rate-limit'), {code:'rate-limit', geminiMsg});
  }
  if (res.status === 400) throw Object.assign(new Error('invalid-key'), {code:'invalid-key'});
  if (!res.ok)            throw Object.assign(new Error('api-error'),   {code:'api-error'});

  const data = await res.json();
  /* proxy retorna { text }, chamada direta retorna resposta bruta do Gemini */
  const text = (_useProxy()
    ? (data.text || '')
    : (data.candidates?.[0]?.content?.parts?.[0]?.text || '')
  ).trim();
  const match = text.match(/\[[\s\S]*?\]/);
  if (!match) throw Object.assign(new Error('parse'), {code:'parse'});

  let parsed;
  try { parsed = JSON.parse(match[0]); } catch(e){ throw Object.assign(new Error('parse'), {code:'parse'}); }
  if (!Array.isArray(parsed) || !parsed.length) throw Object.assign(new Error('parse'), {code:'parse'});

  const pairs = parsed.slice(0, 5).map(item => {
    if (typeof item === 'string') return [item.trim(), null];
    const g = String(item.genre || item.name || '').trim();
    const p = Number.isFinite(+item.pct) ? +item.pct : null;
    return [g, p];
  }).filter(([g]) => g);

  _cache[_ck(artist, title)] = pairs;
  _saveCache();
  return pairs;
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
/* tempo restante até o reset diário do Gemini (04:00 BRT = 07:00 UTC) */
function _msToReset(){
  const now   = new Date();
  const reset = new Date();
  reset.setUTCHours(7, 0, 0, 0);
  if (reset <= now) reset.setUTCDate(reset.getUTCDate() + 1);
  return reset - now;
}
function _timeToReset(){
  const diff = _msToReset();
  const h = Math.floor(diff / 3_600_000);
  const m = Math.floor((diff % 3_600_000) / 60_000);
  return h > 0 ? `${h}h ${m}min` : `${m}min`;
}
function _e(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function trackGenres(t){ return t.gai || t.ge || null; }

/* ================================================================
   FILA DE CLASSIFICAÇÃO AUTOMÁTICA
   ================================================================ */
let _queue    = [];   // tracks ainda não classificadas
let _done     = [];   // {t, pairs} classificadas nesta sessão (mais recentes primeiro)
let _current  = null; // track sendo classificada agora
let _running  = false;
let _paused   = false;
let _retries  = 0;
let _qTimer   = null;
let _reqStart = 0;    // timestamp início da requisição atual
let _avgMs    = 8000; // média móvel do tempo total por faixa (req + delay)
const RATE_MS = 5000; // delay mínimo entre requisições (60s/12req = margem segura)

function _buildQueue(){
  /* playlist ativa primeiro, depois restante do catálogo — sem repetir já classificados */
  const all = window.T || [];
  const plIds = window.state && window.state.playlistIds;
  const plFirst = plIds ? all.filter(t => !t.gai && t.m && plIds.has(t.m.id)) : [];
  const rest    = all.filter(t => !t.gai && !(plFirst.includes(t)));
  _queue = [...plFirst, ...rest];

  /* popula _done com faixas já classificadas do cache (se ainda não estão lá) */
  const doneSet = new Set(_done.map(d => d.t));
  const cached  = all.filter(t => t.gai_pct && t.gai_pct.length && !doneSet.has(t));
  _done = [..._done, ...cached.map(t => ({t, pairs: t.gai_pct}))];
}

function _applyResult(t, pairs){
  t.gai     = _pairsToNames(pairs);
  t.gai_pct = typeof pairs[0] === 'string' ? pairs.map(g => [g, null]) : pairs;
  _done.unshift({t, pairs: t.gai_pct});
  if (_done.length > 300) _done.length = 300;
}

async function _processNext(){
  if (_paused || !_running) return;

  /* pula já classificados que entraram na fila antes */
  while (_queue.length && _queue[0].gai) _queue.shift();
  if (!_queue.length){ _finish(); return; }

  _current = _queue[0];
  _reqStart = Date.now();
  _updateDonut();
  _updateModalLive();

  try {
    const pairs = await classifyApi(_current.artist, _current.title);
    /* atualiza média móvel com tempo real (req + delay) */
    const elapsed = Date.now() - _reqStart;
    _avgMs = Math.round(_avgMs * 0.75 + (elapsed + RATE_MS) * 0.25);
    _applyResult(_current, pairs);
    _queue.shift();
    _retries = 0;
    _current = null;
    _updateDonut();
    _updateModalLive();
    if (typeof render === 'function') render();
    _qTimer = setTimeout(_processNext, RATE_MS);
  } catch(err){
    _current = null;
    if (err.code === 'rate-limit'){
      _retries++;
      /* após 4 tentativas (~3 min) sem sucesso = quase certeza de RPD */
      const isDaily = _retries >= 4 || (err.geminiMsg && /day|daily|quota/i.test(err.geminiMsg));
      if (isDaily){
        _updateDonut('daily');
        _updateModalLive();
        /* tenta de novo após o reset diário (máx 23h para não travar para sempre) */
        _qTimer = setTimeout(() => { _retries = 0; _processNext(); }, Math.min(_msToReset(), 23 * 3_600_000));
      } else {
        const wait = Math.min(20000 * _retries, 90000);
        _updateDonut('limit');
        _qTimer = setTimeout(_processNext, wait);
      }
    } else if (err.code === 'invalid-key'){
      _stopQueue();
      toast('Chave do Gemini inválida — verifique em ai.google.dev');
      _updateDonut('error');
    } else if (err.code === 'no-key'){
      _stopQueue();
    } else {
      /* erro genérico: pula esta faixa */
      _queue.shift();
      _retries = 0;
      _qTimer = setTimeout(_processNext, RATE_MS);
    }
  }
}

function _stopQueue(){
  _running = false; _paused = false; _current = null;
  if (_qTimer){ clearTimeout(_qTimer); _qTimer = null; }
  _updateDonut();
  _updateModalLive();
  _updateToolbarBtn();
}

function _finish(){
  _running = false; _paused = false; _current = null;
  _updateDonut('done');
  _updateModalLive();
  _updateToolbarBtn();
  toast(`✦ ${_done.length} faixas classificadas pela IA`);
  /* esconde o donut após 6s — se o modal estiver aberto, não esconde */
  setTimeout(()=>{ if (!_modalOpen) _hideDonut(); }, 6000);
}

function startQueue(){
  if (_running && !_paused) return; // já rodando — não abre segunda fila
  if (!_useProxy() && !getKey()){ showKeyModal(()=>startQueue()); return; }
  _buildQueue();
  if (!_queue.length){ toast('Todas as faixas já estão classificadas'); return; }
  _running = true; _paused = false; _retries = 0;
  _showDonut();
  _updateToolbarBtn();
  _processNext();
}

function pauseQueue(){
  if (!_running) return;
  _paused = true;
  if (_qTimer){ clearTimeout(_qTimer); _qTimer = null; }
  _updateDonut();
  _updateModalLive();
  _updateToolbarBtn();
}

function resumeQueue(){
  if (!_running || !_paused) return;
  _paused = false;
  _retries = 0;
  _updateToolbarBtn();
  _processNext();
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
  const done = _done.length;
  const pct  = all ? Math.round((done / all) * 100) : 0;

  /* SVG donut: circunferência ≈ 100 com r=15.9 */
  const C = 99.9;
  const dash = (pct / 100) * C;
  const color = _donutState === 'done'  ? 'hsl(var(--h),65%,52%)'
              : _donutState === 'limit'  ? 'hsl(40,80%,55%)'
              : _donutState === 'daily'  ? 'hsl(0,70%,55%)'
              : _donutState === 'error'  ? 'hsl(0,70%,55%)'
              : 'hsl(var(--h),65%,52%)';

  const icon = _donutState === 'done'  ? '✓'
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

  _donutEl.classList.toggle('gm-donut-spin', _running && !_paused && _donutState !== 'limit' && _donutState !== 'daily');
  _donutEl.classList.toggle('gm-donut-done', _donutState === 'done');
}

/* ================================================================
   MODAL EM TEMPO REAL
   ================================================================ */
let _modalOpen = false;
let _modalBody = null;

function openQueueModal(){
  if (_modalOpen) return;
  _modalOpen = true;

  const foot = document.createElement('div'); foot.className = 'mfrow';
  foot.innerHTML =
    `<button class="gbtn" id="gm-modal-pause" type="button"></button>` +
    `<span class="sp"></span>` +
    `<button class="pbtn" type="button" data-close>Fechar</button>`;

  _modalBody = document.createElement('div');
  _modalBody.className = 'gm-modal-body';
  _updateModalLive();

  const md = openModal({title:'✦ Classificação por IA', body: _modalBody, foot, size:'lg', onClose:()=>{ _modalOpen = false; _modalBody = null; }});

  foot.querySelector('[data-close]').addEventListener('click', ()=>md.close());
  const pauseBtn = foot.querySelector('#gm-modal-pause');
  pauseBtn.addEventListener('click', ()=>{
    if (!_running){ startQueue(); }
    else if (_paused){ resumeQueue(); }
    else { pauseQueue(); }
    _updateModalLive();
    _syncPauseBtn(pauseBtn);
  });
  _syncPauseBtn(pauseBtn);
}

function _syncPauseBtn(btn){
  if (!btn) btn = document.getElementById('gm-modal-pause'); if (!btn) return;
  if (!_running)      btn.textContent = '▶ Iniciar';
  else if (_paused)   btn.textContent = '▶ Continuar';
  else                btn.textContent = '⏸ Pausar';
}

function _updateModalLive(){
  if (!_modalBody) return;

  const all  = (window.T || []).length;
  const doneN = _done.length;
  const pct  = all ? Math.round((doneN / all) * 100) : 0;

  const statusTxt = !_running ? 'Parado'
    : _paused ? 'Pausado'
    : _donutState === 'daily' ? `🚫 Limite diário atingido — volta em ${_timeToReset()} (04:00 BRT)`
    : _donutState === 'limit' ? '⏳ Aguardando limite de requisições...'
    : _current ? `Classificando: ${_e(_current.title)} — ${_e(_current.artist)}`
    : 'Iniciando...';

  /* chips de um resultado */
  const chipsHtml = pairs => (pairs || []).map(([g, p]) =>
    `<span class="fl-genre-chip fl-genre-ai">${_e(g)}${p ? `<b> ${p}%</b>` : ''}</span>`
  ).join('');


  /* preserva scroll de cada coluna antes de substituir o HTML */
  const _qSc = _modalBody.querySelector('.gm-modal-col-scroll-queue')?.scrollTop || 0;
  const _dSc = _modalBody.querySelector('.gm-modal-col-scroll-done')?.scrollTop  || 0;

  /* próximas na fila — mostra todas */
  const allNextItems = _queue.map((t, i) =>
    `<div class="gm-ml-row gm-ml-pending">
      <span class="gm-ml-num">${i + 1}</span>
      <span class="gm-ml-info"><b>${_e(t.title)}</b> <span>${_e(t.artist)}</span></span>
    </div>`
  ).join('');

  /* já classificadas — mostra todas (mais recentes primeiro) */
  const allDoneItems = _done.map(({t, pairs}) =>
    `<div class="gm-ml-row gm-ml-done">
      <span class="gm-ml-num">#${t.n}</span>
      <div class="gm-ml-info"><b>${_e(t.title)}</b> <span>${_e(t.artist)}</span>
        <div class="fl-genre-row" style="margin-top:4px">${chipsHtml(pairs)}</div>
      </div>
    </div>`
  ).join('');

  _modalBody.innerHTML = `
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
        <div class="gm-modal-status">${statusTxt}</div>
        <div class="gm-modal-counts">${doneN} de ${all} faixas classificadas</div>
        ${all - doneN > 0 && _running && !_paused
          ? `<div class="gm-modal-eta">Estimativa: ~${Math.ceil((all - doneN) * _avgMs / 60000)} min restantes</div>`
          : ''}
      </div>
    </div>
    ${_current ? `<div class="gm-ml-row gm-ml-current">
      <span class="gm-ml-spinner"></span>
      <div class="gm-ml-info"><b>${_e(_current.title)}</b> <span>${_e(_current.artist)}</span></div>
    </div>` : ''}
    <div class="gm-modal-cols">
      <div class="gm-modal-col">
        <div class="gm-ml-section">Na fila (${_queue.length})</div>
        <div class="gm-modal-col-scroll-queue">
          ${allNextItems || '<div class="gm-ml-more">Fila vazia</div>'}
        </div>
      </div>
      <div class="gm-modal-col">
        <div class="gm-ml-section">Classificadas (${_done.length})</div>
        <div class="gm-modal-col-scroll-done">
          ${allDoneItems || '<div class="gm-ml-more">Nenhuma ainda</div>'}
        </div>
      </div>
    </div>`;

  /* restaura scroll */
  const qEl = _modalBody.querySelector('.gm-modal-col-scroll-queue');
  const dEl = _modalBody.querySelector('.gm-modal-col-scroll-done');
  if (qEl) qEl.scrollTop = _qSc;
  if (dEl) dEl.scrollTop = _dSc;

  _syncPauseBtn();
}

/* atualiza modal se aberto (chamado a cada tick da fila) */
function _tickModal(){ if (_modalOpen) _updateModalLive(); }

/* ================================================================
   TOOLBAR BUTTON
   ================================================================ */
function _updateToolbarBtn(){
  const btn = document.getElementById('dt-gemini'); if (!btn) return;
  const icon = `<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8Z" fill="currentColor" fill-rule="evenodd"/><path d="M8 4.5v4l2.5 1.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`;
  if (_running && !_paused){
    const all = (window.T||[]).length;
    const done = all - _queue.length - (_current ? 1 : 0);
    btn.innerHTML = `${icon}<span>IA ${done}/${all}</span>`;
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
function _waitCatalogThenStart(attempts){
  const T = window.T || [];
  if (T.length === 0){
    if (attempts > 0) setTimeout(() => _waitCatalogThenStart(attempts - 1), 1000);
    return;
  }
  hydrate(); // re-hidrata agora que T está populado
  const pending = T.filter(t => !t.gai).length;
  if (pending > 0) startQueue();
}

function _init(){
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

  /* inicia automaticamente se: usa proxy (produção) OU tem chave local (dev).
     Faz poll até window.T estar carregado (fetch assíncrono pode demorar). */
  if (_useProxy() || getKey()){
    _waitCatalogThenStart(20); // tenta por até 20s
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

})();
