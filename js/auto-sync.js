/* auto-sync.js — verificação periódica de snapshot e auto-aplicação de mudanças
 *
 * Dependências em window (injetadas por script.js / sync.js):
 *   window.spotifyUserToken()   — async, retorna token ou null
 *   state.playlistSpId          — ID Spotify da playlist ativa
 *   window._syncRows            — [{id, n, title, artist, album, date, sec, m}, ...]
 *   window.syncDoUpdate(rows)   — aplica atualização no painel
 *   window.GenerosBanco         — opcional, consulta banco de gêneros
 *   window.openModal({...})     — modal genérico do painel
 */
(function () {
  'use strict';

  /* ── constantes ── */
  const AUTO_SYNC_INTERVAL  = 10 * 60 * 1000;          // 10 min
  const TAB_LOCK_TTL        = 60 * 1000;               // 60s
  const SNAPSHOT_KEY        = 'dashbeat:last-snapshot-id';
  const LAST_CHECK_KEY      = 'dashbeat:last-sync-check';
  const TAB_LOCK_KEY        = 'dashbeat:sync-tab-lock';
  const SNAP_LATEST_KEY     = 'dashbeat:sync-snapshot-latest';
  const WEIRD_COOLDOWN_KEY  = 'dashbeat:weird-spotify-last';
  const TOAST_TIMEOUT       = 8000;
  const SITE_VERSION        = '5.29';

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

  /* ── botão de refresh: estado visual ── */

  function _btnSpinStart() {
    const btn = document.getElementById('sync-refresh-btn');
    if (btn) btn.classList.add('spinning');
  }

  function _btnSpinStop(title) {
    const btn = document.getElementById('sync-refresh-btn');
    if (!btn) return;
    btn.classList.remove('spinning');
    if (title) btn.title = title;
  }

  function _btnUpdateTitle() {
    const btn = document.getElementById('sync-refresh-btn');
    if (!btn) return;
    const last = lsGet(LAST_CHECK_KEY);
    if (!last) { btn.title = 'Nunca conferida'; return; }
    const mins = Math.round((Date.now() - Number(last)) / 60000);
    btn.title = mins <= 1 ? 'Conferida há menos de 1 min'
      : 'Conferida há ' + mins + ' min';
  }

  /* ── toast ── */

  function _showToast(msg, diff) {
    let el = document.getElementById('sync-auto-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'sync-auto-toast';
      el.className = 'sat hidden';
      document.body.appendChild(el);
    }

    el.innerHTML =
      '<span class="sat-msg">' + esc(msg) + '</span>' +
      '<div class="sat-btns">' +
      (diff
        ? '<button class="sat-ver" type="button">Ver</button>'
        : '') +
      '</div>';

    el.classList.remove('hidden');

    if (diff) {
      el.querySelector('.sat-ver').addEventListener('click', function () {
        _showDiffSummary(diff);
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
      if (diff.added && diff.added.length)
        lines.push('<strong>Entraram:</strong><br>' + diff.added.map(function (t) {
          return '+ ' + esc(t.name || t.title) + ' — ' + esc((t.artists && t.artists[0] && t.artists[0].name) || t.artist);
        }).join('<br>'));
      if (diff.removed && diff.removed.length)
        lines.push('<strong>Saíram:</strong><br>' + diff.removed.map(function (t) {
          return '− ' + esc(t.title) + ' — ' + esc(t.artist);
        }).join('<br>'));
      window.openModal({
        title: 'Mudanças aplicadas',
        body: '<div style="font-size:var(--fs-sm);line-height:1.6">' + lines.join('<br><br>') + '</div>',
        size: 'sm',
      });
    }
  }

  /* ── alerta de resposta estranha ── */

  const WEIRD_COOLDOWN_MS = 24 * 60 * 60 * 1000; // 24h

  function _canShowWeirdAlert() {
    const last = lsGet(WEIRD_COOLDOWN_KEY);
    return !last || (Date.now() - Number(last) > WEIRD_COOLDOWN_MS);
  }

  function _showWeirdAlert(expected, received, isEmpty, isIncomplete, onRetry, onApply) {
    if (!_canShowWeirdAlert()) return;

    let el = document.getElementById('sync-weird-alert');
    if (!el) {
      el = document.createElement('div');
      el.id = 'sync-weird-alert';
      el.className = 'swa hidden';
      document.body.appendChild(el);
    }

    // Com _buildFullCatalogUpdate, "Fui eu que apaguei" só atualiza last-playlist.ids
    // sem apagar o catálogo — seguro sempre
    const showApply = !isEmpty && !isIncomplete;
    const devMsg =
      '[Dashbeat bug report]\n' +
      'O que aconteceu: playlist retornou ' + received + ' músicas (esperado: ' + expected + ')\n' +
      'Código de erro: (nenhum — resposta 200 com conteúdo suspeito)\n' +
      'Versão do site: ' + SITE_VERSION + '\n' +
      'Data/hora: ' + new Date().toISOString() + '\n' +
      'Navegador: ' + navigator.userAgent;

    el.innerHTML =
      '<div class="swa-box">' +
        '<p class="swa-title">O Spotify mandou sua playlist estranha.</p>' +
        '<p class="swa-body">Você tinha <strong>' + expected + '</strong> músicas e vieram só <strong>' + received + '</strong>.<br>Deixei o painel como estava.</p>' +
        '<div class="swa-btns">' +
          '<button class="swa-retry" type="button">Tentar de novo</button>' +
          (showApply ? '<button class="swa-apply" type="button">Fui eu que apaguei</button>' : '') +
          '<button class="swa-dev" type="button">Avisar o dev</button>' +
        '</div>' +
        '<div class="swa-copied hidden">Copiado! Cole e mande para o dev do Dashbeat.</div>' +
        '<pre class="swa-devtext hidden">' + esc(devMsg) + '</pre>' +
        '<button class="swa-close" type="button" aria-label="Fechar">✕</button>' +
      '</div>';

    el.classList.remove('hidden');

    el.querySelector('.swa-close').addEventListener('click', function () {
      lsSet(WEIRD_COOLDOWN_KEY, String(Date.now()));
      el.classList.add('hidden');
    });

    el.querySelector('.swa-retry').addEventListener('click', function () {
      el.classList.add('hidden');
      if (typeof onRetry === 'function') onRetry();
    });

    if (showApply) {
      el.querySelector('.swa-apply').addEventListener('click', function () {
        lsSet(WEIRD_COOLDOWN_KEY, String(Date.now()));
        el.classList.add('hidden');
        if (typeof onApply === 'function') onApply();
      });
    }

    el.querySelector('.swa-dev').addEventListener('click', function () {
      const copiedEl  = el.querySelector('.swa-copied');
      const devtextEl = el.querySelector('.swa-devtext');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(devMsg).then(function () {
          copiedEl.classList.remove('hidden');
          devtextEl.classList.add('hidden');
        }).catch(function () {
          copiedEl.classList.add('hidden');
          devtextEl.classList.remove('hidden');
        });
      } else {
        copiedEl.classList.add('hidden');
        devtextEl.classList.remove('hidden');
      }
    });
  }

  /* ── busca snapshot_id ── */

  async function _fetchSnapshotId(token, playlistId) {
    const resp = await fetch(
      'https://api.spotify.com/v1/playlists/' + encodeURIComponent(playlistId) + '?fields=snapshot_id',
      { headers: { Authorization: 'Bearer ' + token } }
    );
    if (!resp.ok) throw Object.assign(new Error('Spotify snapshot_id: ' + resp.status), { status: resp.status });
    const data = await resp.json();
    return data.snapshot_id;
  }

  /* ── busca faixas completa (paginada) ── */

  async function _fetchAllTracks(token, playlistId) {
    const tracks = [];
    let url = 'https://api.spotify.com/v1/playlists/' + encodeURIComponent(playlistId) +
      '/items?limit=100&fields=total,next,items(' +
      'item(id,name,artists(id,name),album(name,album_type,release_date,total_tracks,id),duration_ms,is_local,explicit,track_number,uri,added_at),' +
      'track(id,name,artists(id,name),album(name,album_type,release_date,total_tracks,id),duration_ms,is_local,explicit,track_number,uri),added_at)';

    let totalExpected = null;
    let pagesOk = 0;

    while (url) {
      const resp = await fetch(url, { headers: { Authorization: 'Bearer ' + token } });
      if (!resp.ok) throw Object.assign(new Error('Spotify tracks: ' + resp.status), { status: resp.status });
      const data = await resp.json();
      if (totalExpected === null && data.total != null) totalExpected = data.total;
      for (const item of (data.items || [])) {
        const t = item ? (item.item || item.track) : null;
        if (!t || t.is_local || !t.id) continue;
        tracks.push(Object.assign({}, t, { _addedAt: item.added_at || null }));
      }
      pagesOk++;
      url = data.next || null;
    }

    return { tracks, totalExpected, pagesOk };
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

  /* ── data completa do Spotify (mesmo padrão que spotifyDate em script.js) ── */

  function _spotifyDate(album) {
    const d = (album && album.release_date) || '';
    if (d.length >= 10) return d.slice(0, 10);
    if (d.length === 7) return d + '-01';
    if (d.length === 4) return d + '-01-01';
    return d;
  }

  /* ── playlist rows a partir do catálogo (fonte confiável, independente de _syncRows) ── */

  function _getPlaylistRows() {
    try {
      var _lp = JSON.parse(localStorage.getItem('catalogo-musical:last-playlist') || 'null');
      if (!_lp || !Array.isArray(_lp.ids) || !_lp.ids.length) return window._syncRows || [];
      var _plIdSet = new Set(_lp.ids);
      var _store = JSON.parse(localStorage.getItem('catalogo-musical:v1') || 'null');
      if (!_store || !Array.isArray(_store.rows)) return window._syncRows || [];
      return _store.rows
        .filter(function(r) { return r && r[6] && r[6].id && _plIdSet.has(r[6].id); })
        .map(function(r) {
          return { id: r[6].id, n: r[0], title: r[1], artist: r[2], album: r[3] || '', sec: r[4] || 0, date: r[5] || '', m: r[6] };
        });
    } catch(e) {
      return window._syncRows || [];
    }
  }

  /* ── catálogo completo atualizado: entrou → adiciona; saiu → só tira de newPlIds ──
   * fullRows = TODOS os rows do catálogo + faixas novas do Spotify.
   * Faixas que saíram da playlist NÃO são removidas do fullRows — apenas ficam fora de newPlIds.
   * Garantia por IDs: nenhum ID que estava em catalogRows some de fullRows (nunca filtrado).
   */

  function _buildFullCatalogUpdate(spTracks) {
    var _catalogRows = [];
    try {
      var _cs = JSON.parse(localStorage.getItem('catalogo-musical:v1') || 'null');
      if (_cs && Array.isArray(_cs.rows)) _catalogRows = _cs.rows;
    } catch(e) {}

    // Índice por ID: todos os IDs existentes no catálogo
    var _catalogById = new Map();
    for (var _ci = 0; _ci < _catalogRows.length; _ci++) {
      var _cr = _catalogRows[_ci];
      var _cid = _cr && _cr[6] && _cr[6].id;
      if (_cid) _catalogById.set(_cid, _cr);
    }

    var _maxN = _catalogRows.reduce(function(mx, r) {
      return (Array.isArray(r) && (r[0] || 0) > mx) ? r[0] : mx;
    }, 0);

    // Apenas faixas novas (não estão no catálogo)
    var _newRows = [];
    for (var _si = 0; _si < spTracks.length; _si++) {
      var _t = spTracks[_si];
      if (_catalogById.has(_t.id)) continue;
      var _spDate = _spotifyDate(_t.album) || extractYear(_t.album ? _t.album.release_date : '');
      var _spMeta = typeof window.spotifyMeta === 'function'
        ? Object.assign({}, window.spotifyMeta(_t, _t.album), { uri: _t.uri || '' })
        : (function(_tk) {
            var _m = { id: _tk.id };
            if (typeof _tk.explicit === 'boolean') _m.x = _tk.explicit ? 1 : 0;
            if (_tk.album && _tk.album.album_type)   _m.ty = _tk.album.album_type;
            if (_tk.track_number)                    _m.tn = _tk.track_number;
            if (_tk.album && _tk.album.total_tracks) _m.tt = _tk.album.total_tracks;
            var _aid = (_tk.artists || []).map(function(a) { return a.id; }).filter(Boolean);
            if (_aid.length) _m.aid = _aid;
            _m.uri = _tk.uri || '';
            return _m;
          })(_t);
      var _spArtist = (_t.artists || []).map(function(a) { return a.name; }).join(', ');
      var _spAlbum  = _t.album ? _t.album.name : '';
      var _spSec    = _t.duration_ms ? Math.round(_t.duration_ms / 1000) : 0;
      _newRows.push([++_maxN, _t.name, _spArtist, _spAlbum, _spSec, _spDate, _spMeta]);
      _catalogById.set(_t.id, _newRows[_newRows.length - 1]);
    }

    // fullRows = catálogo inteiro (inalterado) + novas faixas do Spotify
    // Nenhum ID que estava em _catalogRows é removido
    return {
      fullRows: _catalogRows.concat(_newRows),
      newPlIds: spTracks.map(function(_tt) { return _tt.id; }),
    };
  }

  /* ── construção de spotifyRows preservando metadados locais e respeitando ordem ── */

  function _buildSpotifyRows(localRows, spTracks) {
    const localById = new Map();
    for (const row of localRows) {
      const id = row.id || (row.m && row.m.id) || '';
      if (id && !localById.has(id)) localById.set(id, row);
    }

    // Detectar se a playlist local usa added_at como ordem primária
    // Se a correlação entre t.n e added_at for alta, usar added_at para ordenar novas músicas
    // Na prática: manter a posição relativa do Spotify, que já reflete a ordem do usuário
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
                local.date || spYear, mCopy];
      }
      const spDate = _spotifyDate(t.album) || spYear;
      // Mesmo padrão que script.js:10100 → {...spotifyMeta(track, track.album), uri: track.uri || ''}
      const spMeta = typeof window.spotifyMeta === 'function'
        ? Object.assign({}, window.spotifyMeta(t, t.album), { uri: t.uri || '' })
        : (function () {
            const m = { id: t.id };
            if (typeof t.explicit === 'boolean') m.x = t.explicit ? 1 : 0;
            if (t.album && t.album.album_type)   m.ty = t.album.album_type;
            if (t.track_number)                  m.tn = t.track_number;
            if (t.album && t.album.total_tracks) m.tt = t.album.total_tracks;
            const aid = (t.artists || []).map(function (a) { return a.id; }).filter(Boolean);
            if (aid.length) m.aid = aid;
            m.uri = t.uri || '';
            return m;
          })();
      return [n++, t.name, spArtist, spAlbum, spSec, spDate, spMeta];
    });
  }

  /* ── aplicar atualização ── */

  async function _applyUpdate(diff, spotifyRows, newPlIds) {
    if (typeof window.syncDoUpdate !== 'function') {
      console.warn('[auto-sync] syncDoUpdate não disponível');
      return;
    }

    // Trava: verificar que nenhuma faixa existente perdeu data completa ou campos de m
    const _localMap = new Map();
    for (const r of (window._syncRows || [])) {
      const id = r.id || (r.m && r.m.id) || '';
      if (id) _localMap.set(id, r);
    }
    const _guardFails = [];
    for (const newRow of spotifyRows) {
      const m = newRow[6];
      const id = m && m.id;
      if (!id) continue;
      const orig = _localMap.get(id);
      if (!orig) continue;
      const origDate = String(orig.date || '');
      const newDate  = String(newRow[5] || '');
      if (origDate.length > 4 && newDate.length <= 4)
        _guardFails.push({ id, field: 'date', was: origDate, got: newDate });
      if (orig.m) {
        for (const k of Object.keys(orig.m)) {
          const v = orig.m[k];
          if (v === undefined || v === null || v === '') continue;
          if (!m[k] && m[k] !== 0)
            _guardFails.push({ id, field: 'm.' + k, was: v });
        }
      }
    }
    if (_guardFails.length) {
      console.warn('[auto-sync] trava: campos perdidos, abortando', _guardFails);
      _showToast('Atualização cancelada — trava de dados ativada', null);
      _btnSpinStop('Erro: trava de dados');
      return;
    }

    // Backup para "Restaurar cópia anterior" (mesmo formato que sync.js cria)
    const _localRows = window._syncRows || [];
    const _undoData = JSON.stringify(_localRows);
    try {
      localStorage.setItem('sync:undo', _undoData);
      localStorage.setItem('sync:undo-ts', String(Date.now()));
      localStorage.setItem('sync:undo-persist', _undoData);
      localStorage.setItem('sync:undo-persist-ts', String(Date.now()));
    } catch(e) { console.warn('[auto-sync] backup sync:undo falhou', e); }

    // Cópia de segurança completa (para getLatestSnap e recuperação)
    const snapRows = lsGet('catalogo-musical:v1');
    try { lsSet(SNAP_LATEST_KEY, snapRows || ''); } catch(e) {}

    // Salvar estado ANTES do reload para evitar re-detecção e toast duplo
    _updateLastCheck();
    lsSet(SNAPSHOT_KEY, diff._newSnapshotId || '');

    const parts = [];
    if (diff.added.length)
      parts.push(diff.added.length + (diff.added.length === 1 ? ' entrou' : ' entraram'));
    if (diff.removed.length)
      parts.push(diff.removed.length + (diff.removed.length === 1 ? ' saiu' : ' saíram'));
    const toastMsg = parts.length ? 'Playlist atualizada: ' + parts.join(', ') : 'Playlist atualizada';

    // Passar msg, diff resumido e IDs novos para após o reload
    try {
      sessionStorage.setItem('dashbeat:auto-sync-msg', toastMsg);
      sessionStorage.setItem('dashbeat:auto-sync-diff', JSON.stringify({
        added:   diff.added.map(function(t){ return { name: t.name||t.title, artists: t.artists||[] }; }),
        removed: diff.removed.map(function(t){ return { title: t.title, artist: t.artist }; }),
      }));
      if (diff.added.length)
        sessionStorage.setItem('dashbeat:auto-sync-added', JSON.stringify(diff.added.map(function(a){ return a.id; })));
    } catch(e) {}

    // Notificar sync.js para atualizar botão "Restaurar cópia anterior"
    if (typeof window.syncUpdateRestoreVisibility === 'function')
      window.syncUpdateRestoreVisibility();

    // Atualizar last-playlist com apenas os IDs da playlist (não do catálogo inteiro)
    try {
      const _lp = JSON.parse(localStorage.getItem('catalogo-musical:last-playlist') || '{}');
      if (_lp && _lp.name) {
        _lp.ids   = newPlIds || spotifyRows.map(function(r){ return r[6] && r[6].id; }).filter(Boolean);
        _lp.total = _lp.ids.length;
        localStorage.setItem('catalogo-musical:last-playlist', JSON.stringify(_lp));
      }
    } catch(e) {}

    // Trava: catálogo nunca encolhe por atualização de playlist
    try {
      const _guard = JSON.parse(localStorage.getItem('catalogo-musical:v1') || 'null');
      if (_guard && Array.isArray(_guard.rows) && spotifyRows.length < _guard.rows.length) {
        console.warn('[auto-sync] BLOQUEADO: spotifyRows(' + spotifyRows.length + ') < catálogo(' + _guard.rows.length + ')');
        _showToast('Atualização em manutenção — tente novamente em breve', null);
        _btnSpinStop('Atualização em manutenção');
        return;
      }
    } catch(e) {}

    // Suprimir flash duplicado (syncDoUpdate chama setFlash + location.reload)
    window._autoSyncApplying = true;
    try {
      window.syncDoUpdate(spotifyRows);
    } catch(e) {
      console.error('[auto-sync] syncDoUpdate falhou', e);
      window._autoSyncApplying = false;
      _showToast('Erro ao aplicar atualização: ' + (e.message || e), null);
      _btnSpinStop('Erro ao atualizar');
    }
    // Nota: se syncDoUpdate recarregar a página o código abaixo não executa.
  }

  /* ── verificação principal ── */

  async function _checkForUpdates(forced) {
    if (!_acquireLock()) return;
    _btnSpinStart();

    try {
      let token;
      if (typeof window.spotifyUserToken === 'function') {
        try { token = await window.spotifyUserToken(); } catch(e) {}
      }
      // Fallback: alguns builds expõem diretamente window._spotifyToken
      if (!token) token = window._spotifyToken || null;

      if (!token) {
        _releaseLock();
        _btnSpinStop('Sem login — conecte o Spotify');
        return;
      }

      if (!forced) {
        const lastCheck = lsGet(LAST_CHECK_KEY);
        if (lastCheck && Date.now() - Number(lastCheck) < AUTO_SYNC_INTERVAL) {
          _releaseLock();
          _btnUpdateTitle();
          return;
        }
      }

      /* eslint-disable no-undef */
      const playlistId = (typeof state !== 'undefined' && state && state.playlistSpId)
        ? state.playlistSpId : null;
      /* eslint-enable no-undef */
      if (!playlistId) { _releaseLock(); _updateLastCheck(); _btnSpinStop('Tudo em dia'); return; }

      let currentSnapshot;
      try { currentSnapshot = await _fetchSnapshotId(token, playlistId); } catch(e) {
        const st = e.status;
        if (st === 401 || st === 429) { _releaseLock(); _btnSpinStop(); _btnUpdateTitle(); return; }
        console.warn('[auto-sync] snapshot_id falhou:', e.message);
        _releaseLock(); _btnSpinStop(); return;
      }

      const savedSnapshot = lsGet(SNAPSHOT_KEY);
      if (savedSnapshot === currentSnapshot) {
        _updateLastCheck();
        _releaseLock();
        _btnSpinStop('Tudo em dia');
        return;
      }

      // Fonte correta: faixas da playlist aberta, nunca o catálogo inteiro
      const localRows = _getPlaylistRows();
      if (!localRows.length) { _releaseLock(); _btnSpinStop(); return; }

      let fetchResult;
      try { fetchResult = await _fetchAllTracks(token, playlistId); } catch(e) {
        const st = e.status;
        if (st === 401 || st === 429) { _releaseLock(); _btnSpinStop(); _btnUpdateTitle(); return; }
        console.warn('[auto-sync] fetch tracks falhou:', e.message);
        _releaseLock(); _btnSpinStop(); return;
      }

      const { tracks: spTracks, totalExpected, pagesOk } = fetchResult;
      const isIncomplete = totalExpected !== null && spTracks.length < totalExpected * 0.9 && pagesOk > 0;
      const isEmpty = spTracks.length === 0;

      const diff = _lightDiff(localRows, spTracks);
      diff._newSnapshotId = currentSnapshot;

      if (!isEmpty && !diff.added.length && !diff.removed.length) {
        lsSet(SNAPSHOT_KEY, currentSnapshot);
        _updateLastCheck();
        _releaseLock();
        _btnSpinStop('Tudo em dia');
        return;
      }

      const isSuspicious = isEmpty || isIncomplete ||
        diff.removed.length > 20 ||
        (diff.added.length + diff.removed.length) > localRows.length * 0.1;

      const _updateResult = _buildFullCatalogUpdate(spTracks);
      _releaseLock();

      if (!isSuspicious) {
        _btnSpinStop();
        await _applyUpdate(diff, _updateResult.fullRows, _updateResult.newPlIds);
        return;
      }

      // Resposta suspeita: tentar de novo após 10s
      _btnSpinStop();
      console.warn('[auto-sync] resposta suspeita, retentando em 10s');
      await new Promise(function (r) { setTimeout(r, 10000); });

      // Segunda tentativa
      let token2;
      if (typeof window.spotifyUserToken === 'function') {
        try { token2 = await window.spotifyUserToken(); } catch(e) {}
      }
      if (!token2) token2 = window._spotifyToken || null;
      if (!token2) return;

      let fetchResult2;
      try { fetchResult2 = await _fetchAllTracks(token2, playlistId); } catch(e) { return; }

      const { tracks: spTracks2 } = fetchResult2;
      const isIncomplete2 = fetchResult2.totalExpected !== null && spTracks2.length < fetchResult2.totalExpected * 0.9;
      const isEmpty2 = spTracks2.length === 0;

      const diff2 = _lightDiff(localRows, spTracks2);
      diff2._newSnapshotId = currentSnapshot;

      const isSuspicious2 = isEmpty2 || isIncomplete2 ||
        diff2.removed.length > 20 ||
        (diff2.added.length + diff2.removed.length) > localRows.length * 0.1;

      if (!isSuspicious2 && !isEmpty2) {
        // Segunda resposta normal: aplicar (catálogo completo)
        const _updateResult2 = _buildFullCatalogUpdate(spTracks2);
        await _applyUpdate(diff2, _updateResult2.fullRows, _updateResult2.newPlIds);
        return;
      }

      // Segunda também suspeita: mostrar alerta
      // expected usa tamanho da PLAYLIST (não do catálogo)
      const received = isEmpty2 ? 0 : spTracks2.length;
      const expected = localRows.length;

      _showWeirdAlert(
        expected,
        received,
        isEmpty2,
        isIncomplete2,
        function onRetry() { _checkForUpdates(true); },
        function onApply() {
          // "Fui eu que apaguei": só atualiza last-playlist.ids, catálogo intacto
          const _result2 = _buildFullCatalogUpdate(spTracks2);
          _applyUpdate(diff2, _result2.fullRows, _result2.newPlIds);
        }
      );
    } catch(e) {
      console.warn('[auto-sync] erro inesperado:', e);
      _releaseLock();
      _btnSpinStop();
    }
  }

  /* ── aguardar token e verificar (boot) ── */

  async function _waitForTokenAndCheck() {
    let tries = 0;
    while (tries < 30) {
      const hasToken = (typeof window.spotifyUserToken === 'function') || !!window._spotifyToken;
      if (hasToken) {
        // Checar se tem token real (não só a função)
        let tok = window._spotifyToken;
        if (!tok && typeof window.spotifyUserToken === 'function') {
          try { tok = await window.spotifyUserToken(); } catch(e) {}
        }
        if (tok) {
          // Revelar o botão assim que o login estiver pronto
          const btn = document.getElementById('sync-refresh-btn');
          if (btn) {
            btn.removeAttribute('hidden');
            _btnUpdateTitle();
          }
          _checkForUpdates(false);
          return;
        }
      }
      await new Promise(function (r) { setTimeout(r, 500); });
      tries++;
    }
    // Token não apareceu em 15s — desiste silenciosamente
  }

  /* ── inicialização ── */

  document.addEventListener('DOMContentLoaded', function () {
    // Toast e banco após reload de atualização automática
    var _pendingMsg   = (function(){ try { var v = sessionStorage.getItem('dashbeat:auto-sync-msg');   if(v) sessionStorage.removeItem('dashbeat:auto-sync-msg');   return v||null; }   catch(e){ return null; } })();
    var _pendingDiff  = (function(){ try { var v = sessionStorage.getItem('dashbeat:auto-sync-diff');  if(v) sessionStorage.removeItem('dashbeat:auto-sync-diff');  return v ? JSON.parse(v) : null; } catch(e){ return null; } })();
    var _pendingAdded = (function(){ try { var v = sessionStorage.getItem('dashbeat:auto-sync-added'); if(v) sessionStorage.removeItem('dashbeat:auto-sync-added'); return v ? JSON.parse(v) : null; } catch(e){ return null; } })();
    if (_pendingMsg) setTimeout(function(){ _showToast(_pendingMsg, _pendingDiff||null); _btnSpinStop('Atualizado'); }, 500);
    if (_pendingAdded && _pendingAdded.length) {
      setTimeout(function(){
        if (window.GenerosBanco && window.GenerosBanco.fetchFromBank && window.T) {
          var addedSet = new Set(_pendingAdded);
          var newRows = window.T.filter(function(t){ return addedSet.has(t.id||(t.m&&t.m.id)||''); });
          if (newRows.length) window.GenerosBanco.fetchFromBank(newRows).catch(function(){});
        }
      }, 2500);
    }

    // Migração: m.u → m.uri e remoção de m.ai (roda uma vez, fase 5.33)
    var _MIG_URI_KEY = 'dashbeat:mig-meta-uri-2026-12-30';
    if (!localStorage.getItem(_MIG_URI_KEY)) {
      try {
        var _mstore = JSON.parse(localStorage.getItem('catalogo-musical:v1') || 'null');
        if (_mstore && Array.isArray(_mstore.rows)) {
          var _mchanged = 0;
          for (var _mi = 0; _mi < _mstore.rows.length; _mi++) {
            var _mrow = _mstore.rows[_mi];
            if (!Array.isArray(_mrow) || !_mrow[6] || typeof _mrow[6] !== 'object') continue;
            if ('u' in _mrow[6]) {
              if (!_mrow[6].uri) _mrow[6].uri = _mrow[6].u;
              delete _mrow[6].u;
              _mchanged++;
            }
            if ('ai' in _mrow[6]) { delete _mrow[6].ai; _mchanged++; }
          }
          if (_mchanged > 0) {
            localStorage.setItem('catalogo-musical:v1', JSON.stringify(_mstore));
            console.log('[auto-sync] migração meta: ' + _mchanged + ' campos corrigidos (u→uri, ai removido)');
          }
        }
        localStorage.setItem(_MIG_URI_KEY, '1');
      } catch(e) { console.error('[auto-sync] migração meta:', e); }
    }

    // Recuperação de datas truncadas pelo bug 5.29 (roda uma vez)
    var _RECOVERY_KEY = 'dashbeat:recovery-done-2026-12-30';
    if (!localStorage.getItem(_RECOVERY_KEY)) {
      setTimeout(function(){
        try {
          var _store = JSON.parse(localStorage.getItem('catalogo-musical:v1') || 'null');
          if (!_store || !Array.isArray(_store.rows)) return;

          // Fontes de recuperação (não apagar)
          var _src1 = JSON.parse(localStorage.getItem('dashbeat:copia-datas-2026-12-30') || 'null');
          var _src2raw = localStorage.getItem('dashbeat:sync-snapshot-latest');
          var _src2 = null;
          if (_src2raw) {
            try { var _p = JSON.parse(_src2raw); _src2 = Array.isArray(_p) ? _p : (_p && Array.isArray(_p.rows) ? _p.rows : null); } catch(e) {}
          }

          // Montar índice id → data completa
          var _dateMap = {};
          function _indexSource(src) {
            if (!Array.isArray(src)) return;
            for (var _i = 0; _i < src.length; _i++) {
              var _r = src[_i];
              if (!_r) continue;
              var _id, _dt;
              if (Array.isArray(_r)) {
                // linha raw: [n, title, artist, album, sec, date, m]
                _id = (_r[6] && _r[6].id) || '';
                _dt = String(_r[5] || '');
              } else {
                // objeto T-style: {id, date, m, ...}
                _id = (_r.id || (_r.m && _r.m.id)) || '';
                _dt = String(_r.date || '');
              }
              if (_id && _dt.length > 4 && !_dateMap[_id]) _dateMap[_id] = _dt;
            }
          }
          _indexSource(Array.isArray(_src1) ? _src1 : (_src1 && Array.isArray(_src1.rows) ? _src1.rows : _src1));
          _indexSource(_src2);

          if (!Object.keys(_dateMap).length) { localStorage.setItem(_RECOVERY_KEY, '1'); return; }

          var _restored = 0;
          for (var _j = 0; _j < _store.rows.length; _j++) {
            var _row = _store.rows[_j];
            if (!Array.isArray(_row)) continue;
            var _rowDate = String(_row[5] || '');
            if (_rowDate.length !== 4) continue; // já completa ou vazia
            var _rowId = (_row[6] && _row[6].id) || '';
            var _full = _rowId ? _dateMap[_rowId] : null;
            if (_full && _full.slice(0, 4) === _rowDate) {
              _row[5] = _full;
              _restored++;
            }
          }

          if (_restored > 0) {
            try {
              localStorage.setItem('catalogo-musical:v1', JSON.stringify(_store));
              // Verificar que as datas ficaram gravadas antes de marcar como feito
              var _verify = JSON.parse(localStorage.getItem('catalogo-musical:v1') || 'null');
              var _verFull = 0;
              if (_verify && Array.isArray(_verify.rows)) {
                for (var _vj = 0; _vj < _verify.rows.length; _vj++) {
                  if (String(((_verify.rows[_vj]) || [])[5] || '').length > 4) _verFull++;
                }
              }
              console.log('[auto-sync] recuperação: ' + _restored + ' datas restauradas, ' + _verFull + ' completas verificadas');
              // Marcar como feito ANTES do reload para não re-executar
              localStorage.setItem(_RECOVERY_KEY, '1');
              if (typeof window.safeReload === 'function') window.safeReload('date-recovery');
              else location.reload();
              return;
            } catch(e) {
              console.error('[auto-sync] recuperação: falhou ao salvar', e);
            }
          } else {
            console.log('[auto-sync] recuperação: nenhuma data a restaurar');
          }
          localStorage.setItem(_RECOVERY_KEY, '1');
        } catch(e) {
          console.error('[auto-sync] recuperação: erro', e);
        }
      }, 1500);
    }

    // Verificação inicial após o token estar disponível
    _waitForTokenAndCheck();

    // Verificação periódica
    setInterval(function () { _checkForUpdates(false); }, AUTO_SYNC_INTERVAL);

    // Verificar ao voltar para a aba (apenas se passaram 10 min)
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') _checkForUpdates(false);
    });

    // Listener do botão de refresh manual
    document.addEventListener('click', function (e) {
      if (e.target && e.target.closest && e.target.closest('#sync-refresh-btn')) {
        _checkForUpdates(true);
      }
    });
  });

  /* ── API pública ── */

  window._syncAuto = {
    checkNow:    function ()    { return _checkForUpdates(true); },
    getLastCheck: function ()   { return lsGet(LAST_CHECK_KEY); },

    getLatestSnap: function ()  {
      const raw = lsGet(SNAP_LATEST_KEY);
      return raw ? { _rows: raw, _diff: null } : null;
    },

    // expor funções internas para testes
    _lightDiff:               _lightDiff,
    _buildSpotifyRows:        _buildSpotifyRows,
    _buildFullCatalogUpdate:  _buildFullCatalogUpdate,
    _getPlaylistRows:         _getPlaylistRows,
    _acquireLock:             _acquireLock,
    _releaseLock:             _releaseLock,
    _updateLastCheck:         _updateLastCheck,
    _canShowWeirdAlert:       _canShowWeirdAlert,
  };

})();
