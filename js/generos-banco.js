/* js/generos-banco.js — Banco compartilhado de gêneros musicais (cliente)
   Consulta e salva resultados de classificação IA no banco Vercel KV.
   Funciona sempre, mesmo sem proxy e sem chave Gemini.

   window.GenerosBanco = { fetchFromBank, saveToBank, shareLocalGenres } */

(function () {
  'use strict';

  const BANCO_URL  = 'https://dashbeat-smoky.vercel.app/api/genres';
  const TIMEOUT_MS = 4000;

  /* normalização idêntica a api/genres.js e api/classify.js */
  function _normStr(s) {
    return String(s).toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, ' ').trim();
  }

  /* POST com timeout e silêncio em erros */
  async function _post(payload) {
    const ctrl = new AbortController();
    const tId  = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
    try {
      const r = await fetch(BANCO_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: ctrl.signal,
      });
      clearTimeout(tId);
      if (!r.ok) return null;
      return await r.json();
    } catch (e) {
      clearTimeout(tId);
      return null;
    }
  }

  /* fetchFromBank: consulta banco para uma lista de faixas.
     Retorna Map<'artist_norm|title_norm', {genres, model, at}>
     Funciona mesmo sem proxy e sem chave Gemini.                 */
  async function fetchFromBank(tracks) {
    const map = new Map();
    if (!Array.isArray(tracks) || !tracks.length) return map;

    const BATCH = 200;
    for (let i = 0; i < tracks.length; i += BATCH) {
      const chunk = tracks.slice(i, i + BATCH)
        .map(t => ({ artist: String(t.artist || ''), title: String(t.title || '') }))
        .filter(t => t.artist && t.title);
      if (!chunk.length) continue;
      try {
        const data = await _post({ action: 'get', tracks: chunk });
        if (!data || !data.results) continue;
        for (const [key, entry] of Object.entries(data.results)) {
          if (entry && Array.isArray(entry.genres) && entry.genres.length) {
            map.set(_normStr(key), { genres: entry.genres, model: entry.model || 'flash', at: entry.at || 0 });
          }
        }
      } catch (e) {
        /* silencia — site continua normalmente */
      }
    }
    return map;
  }

  /* saveToBank: salva resultados flash (não manuais) no banco.
     Silencia todos os erros — o site nunca pode quebrar por causa do banco. */
  async function saveToBank(items) {
    if (!Array.isArray(items) || !items.length) return;

    const filtered = items
      .filter(it => it && it.model === 'flash' && !it.gaiManual)
      .map(it => ({
        artist: String(it.artist || ''),
        title:  String(it.title  || ''),
        genres: it.genres,
        model:  'flash',
        at:     typeof it.at === 'number' ? it.at : 0,
      }))
      .filter(it => it.artist && it.title && Array.isArray(it.genres) && it.genres.length);

    if (!filtered.length) return;

    const BATCH = 50;
    for (let i = 0; i < filtered.length; i += BATCH) {
      const chunk = filtered.slice(i, i + BATCH);
      try {
        await _post({ action: 'put', items: chunk });
      } catch (e) {
        /* silencia */
      }
    }
  }

  /* shareLocalGenres: coleta faixas flash não-manuais de window.T e envia ao banco.
     Usado pelo botão "Compartilhar gêneros". Retorna {sent, skipped}. */
  async function shareLocalGenres() {
    const T       = window.T || [];
    let sent = 0, skippedLocal = 0, skippedBank = 0;

    const eligible = T.filter(t =>
      t.gai_pct && Array.isArray(t.gai_pct) && t.gai_pct.length &&
      t.gaiModel === 'flash' && !t.gaiManual
    );

    skippedLocal = T.length - eligible.length;

    const items = eligible.map(t => ({
      artist: t.artist,
      title:  t.title,
      genres: t.gai_pct,
      model:  'flash',
      at:     typeof t.gaiAt === 'number' ? t.gaiAt : 0,
    }));

    const BATCH = 50;
    for (let i = 0; i < items.length; i += BATCH) {
      const chunk = items.slice(i, i + BATCH);
      try {
        const data = await _post({ action: 'put', items: chunk });
        if (data && typeof data.saved === 'number') {
          sent         += data.saved;
          skippedBank  += data.skipped || 0;
        }
      } catch (e) {
        /* silencia */
      }
    }

    return { sent, skipped: skippedLocal + skippedBank };
  }

  window.GenerosBanco = { fetchFromBank, saveToBank, shareLocalGenres };

  /* expõe _normStr para testes */
  window.GenerosBanco._normStr = _normStr;
})();
