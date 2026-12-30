/* js/banco-queue.js — Fila persistida de envio de gêneros ao banco compartilhado.
   Coleta resultados Flash da IA, agrupa por 3s ou até 50 itens, envia com retry
   exponencial. Duas abas não enviam o mesmo item em dobro (soft lock via localStorage).
   Nunca inicia a IA nem chama geminiGetKey.

   window.BancoQueue = { add, flush } */

(function () {
'use strict';

const QUEUE_STORE    = 'catalogo-musical:banco-queue';
const LOCK_STORE     = 'catalogo-musical:banco-lock';
const BANCO_URL      = 'https://dashbeat-smoky.vercel.app/api/genres';
const BATCH_SIZE     = 50;
const DEBOUNCE_MS    = 3000;
const LOCK_TTL_MS    = 10000;
const MAX_RETRY_MS   = 32000;
const ITEM_MAX_AGE_MS = 48 * 60 * 60 * 1000; // 48h para limpar itens enviados

let _queue      = [];
let _flushTimer = null;
let _flushing   = false;

/* ---- persistência ---- */
function _load() {
  try {
    const raw = JSON.parse(localStorage.getItem(QUEUE_STORE) || '[]');
    _queue = Array.isArray(raw) ? raw : [];
    // purga itens enviados há mais de 48h
    const cutoff = Date.now() - ITEM_MAX_AGE_MS;
    _queue = _queue.filter(item => !item._sent || (item._sentAt || 0) > cutoff);
  } catch(e) {
    _queue = [];
  }
}

function _save() {
  try { localStorage.setItem(QUEUE_STORE, JSON.stringify(_queue)); } catch(e) {}
}

function _makeKey(artist, title) {
  const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ').trim();
  return norm(artist) + '|' + norm(title);
}

/* ---- lock entre abas ---- */
function _acquireLock() {
  const now = Date.now();
  try {
    const existing = parseInt(localStorage.getItem(LOCK_STORE) || '0', 10);
    if (existing && (now - existing) < LOCK_TTL_MS) return false; // outra aba está enviando
    localStorage.setItem(LOCK_STORE, String(now));
    // verifica dupla escrita (corrida): se o valor lido difere muito do que escrevemos, perdemos
    const readBack = parseInt(localStorage.getItem(LOCK_STORE) || '0', 10);
    return Math.abs(readBack - now) < 100;
  } catch(e) {
    return false;
  }
}

function _releaseLock() {
  try { localStorage.removeItem(LOCK_STORE); } catch(e) {}
}

/* ---- adiciona itens à fila ---- */
function add(items) {
  if (!Array.isArray(items) || !items.length) return;
  _load();

  const existingKeys = new Set(_queue.map(i => _makeKey(i.artist, i.title)));
  let added = 0;

  for (const item of items) {
    if (!item || !item.artist || !item.title) continue;
    if (!Array.isArray(item.genres) || !item.genres.length) continue;
    if (item.model !== 'flash') continue;
    if (item.gaiManual || item.gaiFromBank) continue; // não enviar ajuste manual nem o que veio do banco

    const key = _makeKey(item.artist, item.title);
    if (existingKeys.has(key)) continue; // já está na fila

    _queue.push({
      artist: String(item.artist),
      title:  String(item.title),
      genres: item.genres,
      model:  'flash',
      at:     typeof item.at === 'number' ? item.at : Date.now(),
      _sent:  false,
      _sentAt: 0,
      _nextRetry: 0,
      _retryDelay: 1000,
    });
    existingKeys.add(key);
    added++;
  }

  if (added > 0) {
    _save();
    _scheduleFlush();
  }
}

function _scheduleFlush() {
  if (_flushTimer) clearTimeout(_flushTimer);
  const pendingCount = _queue.filter(i => !i._sent).length;
  const delay = pendingCount >= BATCH_SIZE ? 0 : DEBOUNCE_MS;
  _flushTimer = setTimeout(() => { _flushTimer = null; flush(); }, delay);
}

/* ---- envia lote pendente ---- */
async function flush() {
  if (_flushing) return;
  _load();

  const now = Date.now();
  const pending = _queue.filter(i => !i._sent && (!i._nextRetry || i._nextRetry <= now));
  if (!pending.length) return;

  if (!_acquireLock()) {
    // outra aba está enviando — tenta de novo quando ela libertar o lock
    if (_flushTimer) clearTimeout(_flushTimer);
    _flushTimer = setTimeout(() => { _flushTimer = null; flush(); }, LOCK_TTL_MS + 500);
    return;
  }

  _flushing = true;
  try {
    const batch = pending.slice(0, BATCH_SIZE);
    const payload = {
      action: 'put',
      items: batch.map(i => ({
        artist: i.artist,
        title:  i.title,
        genres: i.genres,
        model:  i.model,
        at:     i.at,
      })),
    };

    let ok = false;
    try {
      const ctrl = new AbortController();
      const tId  = setTimeout(() => ctrl.abort(), 10000);
      const r = await fetch(BANCO_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: ctrl.signal,
      });
      clearTimeout(tId);
      ok = r.ok;
    } catch(e) {
      console.warn('[BancoQueue] flush erro:', e.message || e);
    }

    _load(); // re-lê caso outra aba tenha modificado enquanto enviávamos

    if (ok) {
      const sentKeys = new Set(batch.map(i => _makeKey(i.artist, i.title)));
      for (const item of _queue) {
        if (sentKeys.has(_makeKey(item.artist, item.title))) {
          item._sent   = true;
          item._sentAt = Date.now();
        }
      }
      _save();
      // se ainda há pendentes, agenda próximo envio
      const stillPending = _queue.filter(i => !i._sent && (!i._nextRetry || i._nextRetry <= Date.now()));
      if (stillPending.length) _scheduleFlush();
    } else {
      // falha: backoff exponencial por item
      const failedKeys = new Set(batch.map(i => _makeKey(i.artist, i.title)));
      for (const item of _queue) {
        if (failedKeys.has(_makeKey(item.artist, item.title))) {
          item._retryDelay = Math.min((item._retryDelay || 1000) * 2, MAX_RETRY_MS);
          item._nextRetry  = Date.now() + item._retryDelay;
        }
      }
      _save();
      // agenda re-tentativa
      const minRetry = Math.min(...batch.map(i => {
        const q = _queue.find(x => _makeKey(x.artist, x.title) === _makeKey(i.artist, i.title));
        return q ? q._retryDelay : MAX_RETRY_MS;
      }));
      if (_flushTimer) clearTimeout(_flushTimer);
      _flushTimer = setTimeout(() => { _flushTimer = null; flush(); }, minRetry);
    }
  } finally {
    _flushing = false;
    _releaseLock();
  }
}

/* ---- coordenação entre abas via evento storage ---- */
window.addEventListener('storage', e => {
  if (e.key === LOCK_STORE && !e.newValue) {
    // outra aba liberou o lock — tenta flush se houver pendentes
    _load();
    const now = Date.now();
    if (_queue.some(i => !i._sent && (!i._nextRetry || i._nextRetry <= now))) {
      if (!_flushing && !_flushTimer) flush();
    }
  }
  if (e.key === QUEUE_STORE) {
    _load(); // sincroniza fila de outras abas
  }
});

/* ---- inicialização: re-tenta itens pendentes de sessões anteriores ---- */
(function init() {
  _load();
  const now = Date.now();
  if (_queue.some(i => !i._sent && (!i._nextRetry || i._nextRetry <= now))) {
    setTimeout(flush, 2000); // aguarda a página inicializar
  }
})();

window.BancoQueue = { add, flush };

})();
