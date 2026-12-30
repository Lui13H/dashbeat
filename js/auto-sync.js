/* auto-sync.js — verificação periódica de snapshot e auto-aplicação de mudanças
 *
 * Dependências em window (injetadas por script.js / sync.js):
 *   window.spotifyUserToken()   — async, retorna token ou null
 *   state.playlistSpId          — ID Spotify da playlist ativa
 *   window._syncRows            — [{id, n, title, artist, album, date, sec, m}, ...]
 *   window.syncDoUpdate(rows)   — aplica atualização no painel
 *   window.GenerosBanco         — opcional, consulta banco de gêneros
 *   window.toast(msg)           — opcional, toast simples
 */
(function () {
  'use strict';

  /* ── constantes ── */
  const AUTO_SYNC_INTERVAL  = 10 * 60 * 1000;          // 10 min
  const TAB_LOCK_TTL        = 60 * 1000;               // 60s
  const AUTO_SYNC_KEY       = 'dashbeat:auto-sync';    // 'on'|'off'
  const SNAPSHOT_KEY        = 'dashbeat:last-snapshot-id';
  const LAST_CHECK_KEY      = 'dashbeat:last-sync-check';
  const TAB_LOCK_KEY        = 'dashbeat:sync-tab-lock';
  const SNAP_LATEST_KEY     = 'dashbeat:sync-snapshot-latest';
  const TOAST_TIMEOUT       = 8000;

  /* ── utilitários ── */

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function lsGet(k)       { try { return localStorage.getItem(k); }       catch(e) { return null; } }
  function lsSet(k, v)    { try { localStorage.setItem(k, String(v)); }   catch(e) {} }
  function lsDel(k)       { try { localStorage.removeItem(k); }           catch(e) {} }

  function extractYear(d) { return d ? String(d).slice(0, 4) : ''; }

  /* ── tab lock ── */

  function _acquireLock() {
    const raw = lsGet(TAB_LOCK_KEY);
    if (raw) {
      try {
        const { ts } = JSON.parse(raw);
        if (Date.now() - ts < TAB_LOCK_TTL) return false;
      } catch(e) {}
    }
    lsSet(TAB_LOCK_KEY, JSON.stringify({ ts: Date.now() }));
    return true;
  }

  function _releaseLock() { lsDel(TAB_LOCK_KEY); }
  function _updateLastCheck() { lsSet(LAST_CHECK_KEY, String(Date.now())); }

  /* ── toast ── */

  function _showToast(msg, snap) {
    let el = document.getElementById('sync-auto-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'sync-auto-toast';
      el.className = 'sat hidden';
      document.body.appendChild(el);
    }

    const hasActions = snap && snap._rows;
    el.innerHTML =
      '<span class="sat-msg">' + esc(msg) + '</span>' +
      '<div class="sat-btns">' +
      (hasActions
        ? '<button class="sat-ver" type="button">Ver</button>' +
          '<button class="sat-undo" type="button">Desfazer</button>'
        : '') +
      '</div>';

    el.classList.remove('hidden');

    if (hasActions) {
      el.querySelector('.sat-undo').addEventListener('click', function () {
        el.classList.add('hidden');
        _undoUpdate(snap);
      });
      el.querySelector('.sat-ver').addEventListener('click', function () {
        _showDiffSummary(snap._diff);
      });
    }

    clearTimeout(el._timer);
    el._timer = setTimeout(function () { el.classList.add('hidden'); }, TOAST_TIMEOUT);
  }

  /* ── modal de diff (resumo textual) ── */

  function _showDiffSummary(diff) {
    if (!diff) return;
    if (typeof window.openModal === 'function') {
      const lines = [];
      if (diff.added.length) lines.push('Entraram: ' + diff.added.map(function (t) { return esc(t.title) + ' — ' + esc(t.artist); }).join(', '));
      if (diff.removed.length) lines.push('Saíram: ' + diff.removed.map(function (t) { return esc(t.title) + ' — ' + esc(t.artist); }).join(', '));
      window.openModal({ title: 'Mudanças aplicadas', body: '<p style="font-size:var(--fs-sm);line-height:1.6">' + lines.join('<br><br>') + '</p>', size: 'sm' });
    }
  }

  /* ── modal de confirmação (mudanças suspeitas) ── */

  function _askUserBeforeApplying(diff, spotifyRows) {
    let modal = document.getElementById('sync-auto-confirm-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'sync-auto-confirm-modal';
      modal.className = 'sacm hidden';
      document.body.appendChild(modal);
    }

    modal.innerHTML =
      '<div class="sacm-box">' +
        '<h3>Sua playlist mudou muito de uma vez</h3>' +
        '<p>Entraram: <strong>' + diff.added.length + '</strong> músicas<br>' +
           'Saíram: <strong>' + diff.removed.length + '</strong> músicas</p>' +
        '<p>Deseja aplicar essas mudanças?</p>' +
        '<div class="sacm-btns">' +
          '<button class="sacm-cancel" type="button">Cancelar</button>' +
          '<button class="sacm-apply" type="button">Aplicar</button>' +
        '</div>' +
      '</div>';

    modal.classList.remove('hidden');

    modal.querySelector('.sacm-cancel').addEventListener('click', function () {
      modal.classList.add('hidden');
    });
    modal.querySelector('.sacm-apply').addEventListener('click', function () {
      modal.classList.add('hidden');
      _applyUpdate(diff, spotifyRows);
    });
  }

  /* ── busca snapshot_id ── */

  async function _fetchSnapshotId(token, playlistId) {
    const resp = await fetch(
      'https://api.spotify.com/v1/playlists/' + encodeURIComponent(playlistId) + '?fields=snapshot_id',
      { headers: { Authorization: 'Bearer ' + token } }
    );
    if (!resp.ok) throw new Error('Spotify snapshot_id: ' + resp.status);
    const data = await resp.json();
    return data.snapshot_id;
  }

  /* ── busca faixas completa (paginada) ── */

  async function _fetchAllTracks(token, playlistId) {
    const tracks = [];
    let url = 'https://api.spotify.com/v1/playlists/' + encodeURIComponent(playlistId) +
      '/items?limit=100&fields=total,next,items(' +
      'item(id,name,artists(name),album(name,release_date),duration_ms,is_local),' +
      'track(id,name,artists(name),album(name,release_date),duration_ms,is_local))';

    while (url) {
      const resp = await fetch(url, { headers: { Authorization: 'Bearer ' + token } });
      if (!resp.ok) throw new Error('Spotify tracks: ' + resp.status);
      const data = await resp.json();
      for (const item of (data.items || [])) {
        const t = item ? (item.item || item.track) : null;
        if (!t || t.is_local || !t.id) continue;
        tracks.push(t);
      }
      url = data.next || null;
    }
    return tracks;
  }

  /* ── diff leve (adicionados / removidos por ID) ── */

  function _lightDiff(localRows, spTracks) {
    const localIds = new Set();
    for (const r of localRows) {
      const id = r.id || (r.m && r.m.id) || '';
      if (id) localIds.add(id);
    }
    const spIds = new Set(spTracks.map(function (t) { return t.id; }));

    const added = spTracks.filter(function (t) { return !localIds.has(t.id); });
    const removed = localRows.filter(function (r) {
      const id = r.id || (r.m && r.m.id) || '';
      return id && !spIds.has(id);
    });
    return { added, removed };
  }

  /* ── construção de spotifyRows preservando metadados locais ── */

  function _buildSpotifyRows(localRows, spTracks) {
    const localById = new Map();
    for (const row of localRows) {
      const id = row.id || (row.m && row.m.id) || '';
      if (id && !localById.has(id)) localById.set(id, row);
    }

    let n = 1;
    return spTracks.map(function (t) {
      const spArtist = (t.artists || []).map(function (a) { return a.name; }).join(', ');
      const spAlbum  = t.album ? t.album.name : '';
      const spYear   = extractYear(t.album ? t.album.release_date : '');
      const spSec    = t.duration_ms ? Math.round(t.duration_ms / 1000) : 0;
      const local    = localById.get(t.id);

      if (local) {
        const mCopy = local.m ? Object.assign({}, local.m) : { id: t.id };
        if (!mCopy.id) mCopy.id = t.id;
        return [n++, local.title, local.artist, local.album || '', local.sec || spSec,
                String(local.date || '').slice(0, 4) || spYear, mCopy];
      }
      return [n++, t.name, spArtist, spAlbum, spSec, spYear, { id: t.id }];
    });
  }

  /* ── aplicar atualização ── */

  async function _applyUpdate(diff, spotifyRows) {
    if (typeof window.syncDoUpdate !== 'function') {
      console.warn('[auto-sync] syncDoUpdate não disponível');
      return;
    }

    const snap = { _rows: lsGet('catalogo-musical:v1'), _diff: diff };
    try { lsSet(SNAP_LATEST_KEY, snap._rows || ''); } catch(e) {}

    try {
      window.syncDoUpdate(spotifyRows);
    } catch(e) {
      console.error('[auto-sync] syncDoUpdate falhou', e);
      _showToast('Erro ao aplicar atualização: ' + (e.message || e), null);
      return;
    }

    // consultar banco para novas músicas (nunca dispara IA)
    if (diff.added.length && window.GenerosBanco && window.GenerosBanco.fetchFromBank) {
      try {
        const addedIds = new Set(diff.added.map(function (a) { return a.id; }));
        const newRows = (window._syncRows || []).filter(function (r) {
          return addedIds.has(r.id || (r.m && r.m.id) || '');
        });
        if (newRows.length) await window.GenerosBanco.fetchFromBank(newRows);
      } catch(e) {
        console.warn('[auto-sync] banco query falhou', e);
      }
    }

    window.dispatchEvent(new Event('fx:refresh'));
    _updateLastCheck();
    lsSet(SNAPSHOT_KEY, diff._newSnapshotId || '');

    const parts = [];
    if (diff.added.length)
      parts.push(diff.added.length + (diff.added.length === 1 ? ' entrou' : ' entraram'));
    if (diff.removed.length)
      parts.push(diff.removed.length + (diff.removed.length === 1 ? ' saiu' : ' saíram'));

    _showToast(parts.length ? 'Playlist atualizada: ' + parts.join(', ') : 'Playlist atualizada', snap);
  }

  /* ── desfazer ── */

  function _undoUpdate(snap) {
    if (!snap || !snap._rows) { _showToast('Nada para desfazer.', null); return; }
    if (typeof window.syncDoUpdate !== 'function') { _showToast('syncDoUpdate não disponível.', null); return; }

    let saved;
    try { saved = JSON.parse(snap._rows); } catch(e) { _showToast('Cópia inválida.', null); return; }

    // aceita tanto {rows:[]} quanto [] direto
    const rawRows = Array.isArray(saved) ? saved : (saved && Array.isArray(saved.rows) ? saved.rows : null);
    if (!rawRows) { _showToast('Cópia inválida.', null); return; }

    try {
      window.syncDoUpdate(rawRows);
      window.dispatchEvent(new Event('fx:refresh'));
      _showToast('Atualização desfeita.', null);
    } catch(e) {
      _showToast('Erro ao desfazer: ' + (e.message || e), null);
    }
  }

  /* ── verificação principal ── */

  async function _checkForUpdates(forced) {
    if (!forced && lsGet(AUTO_SYNC_KEY) === 'off') return;
    if (!_acquireLock()) return;

    try {
      if (typeof window.spotifyUserToken !== 'function') { _releaseLock(); return; }

      let token;
      try { token = await window.spotifyUserToken(); } catch(e) { _releaseLock(); return; }
      if (!token) { _releaseLock(); return; }

      if (!forced) {
        const lastCheck = lsGet(LAST_CHECK_KEY);
        if (lastCheck && Date.now() - Number(lastCheck) < AUTO_SYNC_INTERVAL) {
          _releaseLock(); return;
        }
      }

      /* eslint-disable no-undef */
      const playlistId = (typeof state !== 'undefined' && state && state.playlistSpId)
        ? state.playlistSpId : null;
      /* eslint-enable no-undef */
      if (!playlistId) { _releaseLock(); _updateLastCheck(); return; }

      let currentSnapshot;
      try { currentSnapshot = await _fetchSnapshotId(token, playlistId); } catch(e) {
        console.warn('[auto-sync] snapshot_id falhou:', e.message);
        _releaseLock(); return;
      }

      const savedSnapshot = lsGet(SNAPSHOT_KEY);
      if (savedSnapshot === currentSnapshot) {
        _updateLastCheck();
        _releaseLock();
        return;
      }

      const localRows = window._syncRows;
      if (!localRows || !localRows.length) { _releaseLock(); return; }

      let spTracks;
      try { spTracks = await _fetchAllTracks(token, playlistId); } catch(e) {
        console.warn('[auto-sync] fetch tracks falhou:', e.message);
        _releaseLock(); return;
      }
      if (!spTracks.length) { _releaseLock(); return; }

      const diff = _lightDiff(localRows, spTracks);
      diff._newSnapshotId = currentSnapshot;

      if (!diff.added.length && !diff.removed.length) {
        lsSet(SNAPSHOT_KEY, currentSnapshot);
        _updateLastCheck();
        _releaseLock();
        return;
      }

      const isSuspicious =
        diff.added.length > 20 || diff.removed.length > 20 ||
        (diff.added.length + diff.removed.length) > localRows.length * 0.1 ||
        spTracks.length === 0;

      const spotifyRows = _buildSpotifyRows(localRows, spTracks);
      _releaseLock();

      if (isSuspicious) {
        _askUserBeforeApplying(diff, spotifyRows);
      } else {
        await _applyUpdate(diff, spotifyRows);
      }
    } catch(e) {
      console.warn('[auto-sync] erro inesperado:', e);
      _releaseLock();
    }
  }

  /* ── inicialização ── */

  document.addEventListener('DOMContentLoaded', function () {
    setInterval(function () { _checkForUpdates(false); }, AUTO_SYNC_INTERVAL);
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') _checkForUpdates(false);
    });
  });

  /* ── API pública ── */

  window._syncAuto = {
    checkNow:    function ()    { return _checkForUpdates(true); },
    isEnabled:   function ()    { return lsGet(AUTO_SYNC_KEY) !== 'off'; },
    enable:      function ()    { lsSet(AUTO_SYNC_KEY, 'on'); },
    disable:     function ()    { lsSet(AUTO_SYNC_KEY, 'off'); },
    getLastCheck: function ()   { return lsGet(LAST_CHECK_KEY); },

    // expor funções internas para testes
    _lightDiff:         _lightDiff,
    _buildSpotifyRows:  _buildSpotifyRows,
    _acquireLock:       _acquireLock,
    _releaseLock:       _releaseLock,
    _updateLastCheck:   _updateLastCheck,
  };

})();
