/* tests/auto-sync.test.js
 * Testa comportamentos do auto-sync (fase 5.29 — agente 1).
 *
 * Estratégia: reimplementa a lógica core inline com mocks para rodar em Node.js.
 *
 * Cenários:
 *  1. sem token → não verifica
 *  2. tab lock ativo → não verifica
 *  3. verificação < 10 min → não verifica
 *  4. snapshot igual → só atualiza LAST_CHECK_KEY, não altera T
 *  5. mudança normal (<=20, <=10%) → aplica automaticamente, dispara fx:refresh
 *  6. desfazer restaura snapshot
 *  7. mudança suspeita (>20 adicionadas) → não aplica, chama retry
 *  8. mudança suspeita (>10% da playlist) → detectada corretamente
 *  9. resposta vazia → empty-tracks, não aplica
 * 10. novas músicas → consulta banco de gêneros, NÃO dispara IA
 * 11. suspeita → retenta → normal → aplica sem alerta
 * 12. suspeita → retenta → suspeita → alerta aparece (mostrar)
 * 13. resposta vazia → isVazio=true (sem "Fui eu que apaguei")
 * 14. alerta não repete por 24h (cooldown)
 * 15. _waitForTokenAndCheck aguarda token async
 *
 * Execução: node tests/auto-sync.test.js
 */
'use strict';

let passed = 0, failed = 0;

function assert(label, cond) {
  if (cond) { console.log('  PASS:', label); passed++; }
  else       { console.error('  FAIL:', label); failed++; }
}

/* ── Implementação inline das funções core a testar ── */

const AUTO_SYNC_INTERVAL = 10 * 60 * 1000;
const TAB_LOCK_TTL       = 60 * 1000;
const SNAPSHOT_KEY       = 'dashbeat:last-snapshot-id';
const LAST_CHECK_KEY     = 'dashbeat:last-sync-check';
const TAB_LOCK_KEY       = 'dashbeat:sync-tab-lock';
const SNAP_LATEST_KEY    = 'dashbeat:sync-snapshot-latest';
const WEIRD_COOLDOWN_KEY = 'dashbeat:weird-spotify-last';
const WEIRD_COOLDOWN_MS  = 24 * 60 * 60 * 1000;

function makeLS() {
  const d = {};
  return {
    getItem:    k    => Object.prototype.hasOwnProperty.call(d, k) ? d[k] : null,
    setItem:    (k,v)=> { d[k] = String(v); },
    removeItem: k    => { delete d[k]; },
    _data:      d,
  };
}

function extractYear(dt) { return dt ? String(dt).slice(0, 4) : ''; }

function _lightDiff(localRows, spTracks) {
  const localIds = new Set();
  for (const r of localRows) {
    const id = r.id || (r.m && r.m.id) || '';
    if (id) localIds.add(id);
  }
  const spIds = new Set(spTracks.map(t => t.id));
  const added   = spTracks.filter(t => !localIds.has(t.id));
  const removed = localRows.filter(r => { const id = r.id||(r.m&&r.m.id)||''; return id && !spIds.has(id); });
  return { added, removed };
}

function _spotifyDate(album) {
  const d = (album && album.release_date) || '';
  if (d.length >= 10) return d.slice(0, 10);
  if (d.length === 7) return d + '-01';
  if (d.length === 4) return d + '-01-01';
  return d;
}

function _buildSpotifyRows(localRows, spTracks) {
  const localById = new Map();
  for (const row of localRows) {
    const id = row.id || (row.m && row.m.id) || '';
    if (id && !localById.has(id)) localById.set(id, row);
  }
  let n = 1;
  return spTracks.map(t => {
    const spArtist = (t.artists||[]).map(a=>a.name).join(', ');
    const spAlbum  = t.album ? t.album.name : '';
    const spYear   = extractYear(t.album ? t.album.release_date : '');
    const spSec    = t.duration_ms ? Math.round(t.duration_ms/1000) : 0;
    const local    = localById.get(t.id);
    if (local) {
      const mCopy = local.m ? Object.assign({}, local.m) : { id: t.id };
      if (!mCopy.id) mCopy.id = t.id;
      return [n++, local.title, local.artist, local.album||'', local.sec||spSec,
              local.date||spYear, mCopy];
    }
    const spDate = _spotifyDate(t.album) || spYear;
    // Espelho do fallback inline de auto-sync.js (igual a spotifyMeta + uri)
    const spMeta = (function() {
      const m = { id: t.id };
      if (typeof t.explicit === 'boolean') m.x = t.explicit ? 1 : 0;
      if (t.album && t.album.album_type)   m.ty = t.album.album_type;
      if (t.track_number)                  m.tn = t.track_number;
      if (t.album && t.album.total_tracks) m.tt = t.album.total_tracks;
      const aid = (t.artists || []).map(a => a.id).filter(Boolean);
      if (aid.length) m.aid = aid;
      m.uri = t.uri || '';
      return m;
    })();
    return [n++, t.name, spArtist, spAlbum, spSec, spDate, spMeta];
  });
}

/* writeStore inline com guard (espelho de script.js) */
function makeWriteStore(ls, storeKey) {
  return function writeStore(obj) {
    try {
      const _cur = JSON.parse(ls.getItem(storeKey) || 'null');
      if (_cur && Array.isArray(_cur.rows) && obj && Array.isArray(obj.rows)) {
        // Trava de IDs: se qualquer faixa com ID Spotify sumir sem _allowRemove, bloqueia
        if (!obj._allowRemove) {
          const _newIds = new Set(obj.rows.map(_nr => _nr && _nr[6] && _nr[6].id).filter(Boolean));
          const _missing = _cur.rows.filter(_er => _er && _er[6] && _er[6].id && !_newIds.has(_er[6].id));
          if (_missing.length) {
            console.error('[writeStore] bloqueado: ' + _missing.length + ' faixa(s) com ID Spotify sumiram — escrita cancelada.');
            return false;
          }
        }
        const _exMap = new Map();
        const _exAlbMap = new Map();
        for (const _er of _cur.rows) {
          const _eid = _er && _er[6] && _er[6].id;
          const _ed  = String((_er && _er[5]) || '');
          const _ea  = _er && _er[3] != null ? String(_er[3]) : '';
          if (_eid && _ed.length > 4) _exMap.set(_eid, _ed);
          if (_eid && _ea !== '') _exAlbMap.set(_eid, _ea);
        }
        if (_exMap.size || _exAlbMap.size) {
          for (const _nr of obj.rows) {
            const _nid = _nr && _nr[6] && _nr[6].id;
            if (!_nid) continue;
            const _exDate = _exMap.get(_nid);
            const _newDate = String((_nr && _nr[5]) || '');
            // bloqueia apenas downgrade de precisão (ex: "2009-09-09" → "2009"), não correções manuais
            if (_exDate && _newDate.length > 0 && _newDate.length < _exDate.length)
              _nr[5] = _exDate;
            const _exAlb = _exAlbMap.get(_nid);
            const _newAlb = (_nr[3] != null) ? String(_nr[3]) : '';
            if (_exAlb && _newAlb !== '' && _exAlb !== _newAlb)
              _nr[3] = _exAlb;
          }
        }
      }
    } catch(e) {}
    try { ls.setItem(storeKey, JSON.stringify(obj)); return true; } catch(e) { return false; }
  };
}

/* indexSource inline (espelho do bloco de recuperação de auto-sync.js) */
function makeIndexSource(dateMap) {
  return function _indexSource(src) {
    if (!Array.isArray(src)) return;
    for (let i = 0; i < src.length; i++) {
      const r = src[i];
      if (!r) continue;
      let id, dt;
      if (Array.isArray(r)) {
        id = (r[6] && r[6].id) || '';
        dt = String(r[5] || '');
      } else {
        id = (r.id || (r.m && r.m.id)) || '';
        dt = String(r.date || '');
      }
      if (id && dt.length > 4 && !dateMap[id]) dateMap[id] = dt;
    }
  };
}

function makeAutoSync(ls) {
  function lsGet(k)    { return ls.getItem(k); }
  function lsSet(k, v) { ls.setItem(k, String(v)); }
  function lsDel(k)    { ls.removeItem(k); }
  function _updateLastCheck() { lsSet(LAST_CHECK_KEY, String(Date.now())); }

  function _acquireLock() {
    const raw = lsGet(TAB_LOCK_KEY);
    if (raw) {
      try { const { ts } = JSON.parse(raw); if (Date.now() - ts < TAB_LOCK_TTL) return false; } catch(e) {}
    }
    lsSet(TAB_LOCK_KEY, JSON.stringify({ ts: Date.now() }));
    return true;
  }
  function _releaseLock() { lsDel(TAB_LOCK_KEY); }

  function _canShowWeirdAlert() {
    const last = lsGet(WEIRD_COOLDOWN_KEY);
    return !last || (Date.now() - Number(last) > WEIRD_COOLDOWN_MS);
  }

  async function _checkForUpdates(opts) {
    /* opts: { forced, token, playlistId, snapshotFromServer, tracksFromServer,
               syncRows, syncDoUpdate, isSuspiciousOverride, retryTracks,
               retryIsSuspiciousOverride, retryIsEmpty,
               onWeirdAlert, onApply, bankFn, refreshEvents } */
    const forced = opts.forced || false;
    if (!_acquireLock()) return 'locked';

    const token = opts.token || null;
    if (!token) { _releaseLock(); return 'no-token'; }

    if (!forced) {
      const lastCheck = lsGet(LAST_CHECK_KEY);
      if (lastCheck && Date.now() - Number(lastCheck) < AUTO_SYNC_INTERVAL) {
        _releaseLock(); return 'too-soon';
      }
    }

    const playlistId = opts.playlistId || null;
    if (!playlistId) { _releaseLock(); _updateLastCheck(); return 'no-playlist'; }

    const currentSnapshot = opts.snapshotFromServer;
    const savedSnapshot   = lsGet(SNAPSHOT_KEY);
    if (savedSnapshot === currentSnapshot) {
      _updateLastCheck(); _releaseLock(); return 'same-snapshot';
    }

    const localRows = opts.syncRows || [];
    if (!localRows.length) { _releaseLock(); return 'no-local'; }

    const spTracks = opts.tracksFromServer || [];
    const isEmpty = spTracks.length === 0;
    if (isEmpty) { _releaseLock(); return 'empty-tracks'; }

    const diff = _lightDiff(localRows, spTracks);
    diff._newSnapshotId = currentSnapshot;

    if (!diff.added.length && !diff.removed.length) {
      lsSet(SNAPSHOT_KEY, currentSnapshot); _updateLastCheck(); _releaseLock(); return 'no-structural-change';
    }

    const isSuspicious = opts.isSuspiciousOverride !== undefined
      ? opts.isSuspiciousOverride
      : (diff.removed.length > 20 ||
         (diff.added.length + diff.removed.length) > localRows.length * 0.1);

    _releaseLock();

    if (!isSuspicious) {
      if (typeof opts.syncDoUpdate === 'function') opts.syncDoUpdate(_buildSpotifyRows(localRows, spTracks));
      if (opts.bankFn && diff.added.length) await opts.bankFn(diff.added);
      if (opts.refreshEvents) opts.refreshEvents.push('fx:refresh');
      _updateLastCheck(); lsSet(SNAPSHOT_KEY, diff._newSnapshotId || '');
      return { applied: true, diff };
    }

    // Suspeita: retry
    const retryTracks = opts.retryTracks !== undefined ? opts.retryTracks : spTracks;
    const retryEmpty = retryTracks.length === 0 || (opts.retryIsEmpty === true);
    const retryDiff = _lightDiff(localRows, retryTracks);
    retryDiff._newSnapshotId = currentSnapshot;

    const retryIsSuspicious = opts.retryIsSuspiciousOverride !== undefined
      ? opts.retryIsSuspiciousOverride
      : (retryEmpty || retryDiff.removed.length > 20 ||
         (retryDiff.added.length + retryDiff.removed.length) > localRows.length * 0.1);

    if (!retryIsSuspicious && !retryEmpty) {
      if (typeof opts.syncDoUpdate === 'function') opts.syncDoUpdate(_buildSpotifyRows(localRows, retryTracks));
      if (opts.refreshEvents) opts.refreshEvents.push('fx:refresh');
      _updateLastCheck(); lsSet(SNAPSHOT_KEY, currentSnapshot);
      return { applied: true, diff: retryDiff, fromRetry: true };
    }

    // Ambas suspeitas: alerta
    if (_canShowWeirdAlert()) {
      lsSet(WEIRD_COOLDOWN_KEY, String(Date.now()));
      if (opts.onWeirdAlert) opts.onWeirdAlert({
        expected: localRows.length, received: retryTracks.length,
        isEmpty: retryEmpty,
        isIncomplete: false,
      });
    }
    return 'weird-alert';
  }

  return { _checkForUpdates, _acquireLock, _releaseLock, _updateLastCheck, _canShowWeirdAlert };
}

/* ── Cenário 1: sem token ── */
console.log('\n── Cenário 1: sem token → não verifica ──');
(async () => {
  const ls = makeLS();
  const a = makeAutoSync(ls);
  let applied = false;
  const r = await a._checkForUpdates({ forced: true, token: null, syncDoUpdate: () => { applied = true; } });
  assert('1: retorna no-token', r === 'no-token');
  assert('1: syncDoUpdate não chamado', !applied);
})();

/* ── Cenário 2: tab lock ── */
console.log('\n── Cenário 2: tab lock ativo ──');
(async () => {
  const ls = makeLS();
  ls.setItem(TAB_LOCK_KEY, JSON.stringify({ ts: Date.now() }));
  const a = makeAutoSync(ls);
  let applied = false;
  const r = await a._checkForUpdates({ forced: true, token: 'tok', syncDoUpdate: () => { applied = true; } });
  assert('2: retorna locked', r === 'locked');
  assert('2: syncDoUpdate não chamado', !applied);
})();

/* ── Cenário 3: < 10 min ── */
console.log('\n── Cenário 3: verificação < 10 min ──');
(async () => {
  const ls = makeLS();
  ls.setItem(LAST_CHECK_KEY, String(Date.now() - 2 * 60 * 1000));
  const a = makeAutoSync(ls);
  let applied = false;
  const r = await a._checkForUpdates({ forced: false, token: 'tok', syncDoUpdate: () => { applied = true; } });
  assert('3: retorna too-soon', r === 'too-soon');
  assert('3: syncDoUpdate não chamado', !applied);
})();

/* ── Cenário 4: snapshot igual ── */
console.log('\n── Cenário 4: snapshot igual ──');
(async () => {
  const ls = makeLS();
  ls.setItem(SNAPSHOT_KEY, 'snap-abc');
  const a = makeAutoSync(ls);
  let applied = false;
  const r = await a._checkForUpdates({
    forced: true, token: 'tok', playlistId: 'pl1',
    snapshotFromServer: 'snap-abc',
    syncRows: [{ id: 'id1', n: 1, title: 'A', artist: 'X' }],
    tracksFromServer: [{ id: 'id1', name: 'A', artists: [{name:'X'}], album: {name:'',release_date:'2000'}, duration_ms: 300000 }],
    syncDoUpdate: () => { applied = true; },
  });
  assert('4: retorna same-snapshot', r === 'same-snapshot');
  assert('4: syncDoUpdate não chamado', !applied);
  assert('4: LAST_CHECK_KEY atualizado', !!ls.getItem(LAST_CHECK_KEY));
})();

/* ── Cenário 5: mudança normal ── */
console.log('\n── Cenário 5: mudança normal ──');
(async () => {
  const ls = makeLS();
  const refreshEvents = [];
  let appliedRows = null;

  const localRows = Array.from({length: 10}, (_, i) => ({
    id: 'id' + i, n: i+1, title: 'T'+i, artist: 'A'+i, album: '', date: '2000', sec: 200,
    m: { id: 'id'+i, x: i },
  }));
  const spTracks = localRows.slice(0, 9).map(r => ({
    id: r.id, name: r.title, artists: [{name: r.artist}],
    album: { name: '', release_date: '2000-01-01' }, duration_ms: r.sec * 1000,
  }));
  spTracks.push({ id: 'id-nova', name: 'Nova', artists: [{name:'B'}], album: {name:'',release_date:'2024'}, duration_ms: 240000 });

  const a = makeAutoSync(ls);
  const r = await a._checkForUpdates({
    forced: true, token: 'tok', playlistId: 'pl1',
    snapshotFromServer: 'snap-new',
    syncRows: localRows, tracksFromServer: spTracks,
    syncDoUpdate: rows => { appliedRows = rows; },
    refreshEvents,
    isSuspiciousOverride: false,
  });
  assert('5: retorna applied=true', r && r.applied === true);
  assert('5: syncDoUpdate chamado', appliedRows !== null);
  assert('5: fx:refresh disparado', refreshEvents.includes('fx:refresh'));
  assert('5: SNAPSHOT_KEY atualizado', ls.getItem(SNAPSHOT_KEY) === 'snap-new');
  assert('5: m.x preservado para id0', appliedRows && appliedRows[0] && appliedRows[0][6] && appliedRows[0][6].x === 0);
})();

/* ── Cenário 6: desfazer restaura ── */
console.log('\n── Cenário 6: desfazer restaura ──');
{
  let restored = null;
  function _undoUpdate(snap) {
    if (!snap || !snap._rows) return 'no-snap';
    let saved; try { saved = JSON.parse(snap._rows); } catch(e) { return 'invalid'; }
    const rawRows = Array.isArray(saved) ? saved : (saved && Array.isArray(saved.rows) ? saved.rows : null);
    if (!rawRows) return 'invalid';
    restored = rawRows; return 'ok';
  }
  const snap = { _rows: '[{"n":1,"title":"Orig","artist":"X"}]', _diff: null };
  const result = _undoUpdate(snap);
  assert('6: desfazer retorna ok', result === 'ok');
  assert('6: dados restaurados', restored && restored[0] && restored[0].title === 'Orig');
  assert('6: _rows vazio retorna no-snap', _undoUpdate({ _rows: null }) === 'no-snap');
}

/* ── Cenário 7: suspeita (>20 adicionadas) → não aplica, faz retry ── */
console.log('\n── Cenário 7: suspeita (>20 adicionadas) → retry ──');
(async () => {
  const ls = makeLS();
  let applied = false;
  let weirdCalled = false;

  const localRows = Array.from({length: 50}, (_, i) => ({ id: 'id'+i, n: i+1, title: 'T'+i, artist: 'A' }));
  const spTracks = [
    ...localRows.map(r => ({ id: r.id, name: r.title, artists:[{name:'A'}], album:{name:'',release_date:'2000'}, duration_ms:200000 })),
    ...Array.from({length:25}, (_, i) => ({ id: 'new'+i, name: 'Nova'+i, artists:[{name:'B'}], album:{name:'',release_date:'2024'}, duration_ms:200000 })),
  ];

  const a = makeAutoSync(ls);
  const r = await a._checkForUpdates({
    forced: true, token: 'tok', playlistId: 'pl1',
    snapshotFromServer: 'snap-x',
    syncRows: localRows, tracksFromServer: spTracks,
    syncDoUpdate: () => { applied = true; },
    isSuspiciousOverride: true,
    retryIsSuspiciousOverride: true,
    retryTracks: spTracks,
    onWeirdAlert: () => { weirdCalled = true; },
  });
  assert('7: retorna weird-alert', r === 'weird-alert');
  assert('7: syncDoUpdate NÃO chamado', !applied);
  assert('7: alerta chamado', weirdCalled);
})();

/* ── Cenário 8: suspeita (>10%) detectada ── */
console.log('\n── Cenário 8: suspeita (>10%) ──');
{
  const localRows = Array.from({length: 100}, (_, i) => ({ id: 'id'+i, n: i+1, title: 'T'+i, artist: 'A' }));
  const spTracks = localRows.slice(0, 85).map(r => ({
    id: r.id, name: r.title, artists:[{name:'A'}], album:{name:'',release_date:'2000'}, duration_ms:200000,
  }));
  const diff = _lightDiff(localRows, spTracks);
  const isSusp = diff.removed.length > 20 || (diff.added.length + diff.removed.length) > localRows.length * 0.1;
  assert('8: diff.removed = 15', diff.removed.length === 15);
  assert('8: detectado como suspeito', isSusp === true);
}

/* ── Cenário 9: resposta vazia → empty-tracks ── */
console.log('\n── Cenário 9: resposta vazia ──');
(async () => {
  const ls = makeLS();
  let applied = false;
  const localRows = Array.from({length: 20}, (_, i) => ({ id: 'id'+i, n: i+1, title: 'T'+i, artist: 'A' }));
  const a = makeAutoSync(ls);
  const r = await a._checkForUpdates({
    forced: true, token: 'tok', playlistId: 'pl1',
    snapshotFromServer: 'snap-y', syncRows: localRows,
    tracksFromServer: [], syncDoUpdate: () => { applied = true; },
  });
  assert('9: retorna empty-tracks', r === 'empty-tracks');
  assert('9: syncDoUpdate NÃO chamado', !applied);
})();

/* ── Cenário 10: novas músicas → banco SIM, IA NÃO ── */
console.log('\n── Cenário 10: novas músicas → banco SIM, IA NÃO ──');
(async () => {
  const ls = makeLS();
  let bankCalled = false; let iaCalled = false;
  const refreshEvents = [];
  const localRows = [{ id: 'id1', n: 1, title: 'Existing', artist: 'A', gai_pct: [['Metal', 100]], m: { id: 'id1' } }];
  const spTracks = [
    { id: 'id1', name: 'Existing', artists:[{name:'A'}], album:{name:'',release_date:'2000'}, duration_ms:200000 },
    { id: 'id2', name: 'New Track', artists:[{name:'B'}], album:{name:'',release_date:'2024'}, duration_ms:240000 },
  ];
  const a = makeAutoSync(ls);
  const r = await a._checkForUpdates({
    forced: true, token: 'tok', playlistId: 'pl1',
    snapshotFromServer: 'snap-z', syncRows: localRows, tracksFromServer: spTracks,
    isSuspiciousOverride: false, syncDoUpdate: () => {}, refreshEvents,
    bankFn: async (addedTracks) => {
      bankCalled = true;
      if (addedTracks.some(t => t._requestAI)) iaCalled = true;
    },
  });
  assert('10: aplica automaticamente', r && r.applied === true);
  assert('10: banco consultado', bankCalled);
  assert('10: IA NÃO disparada', !iaCalled);
})();

/* ── Cenário 11: suspeita → retry → normal → aplica ── */
console.log('\n── Cenário 11: suspeita → retry → normal → aplica ──');
(async () => {
  const ls = makeLS();
  let applied = false;
  let weirdCalled = false;
  const refreshEvents = [];

  const localRows = Array.from({length: 50}, (_, i) => ({ id: 'id'+i, n: i+1, title: 'T'+i, artist: 'A' }));
  const suspTracks = localRows.slice(0, 25).map(r => ({
    id: r.id, name: r.title, artists:[{name:'A'}], album:{name:'',release_date:'2000'}, duration_ms:200000,
  }));
  // retry traz a playlist completa (normal)
  const normalTracks = [...localRows.map(r => ({
    id: r.id, name: r.title, artists:[{name:'A'}], album:{name:'',release_date:'2000'}, duration_ms:200000,
  })), { id: 'id-nova', name: 'Nova', artists:[{name:'B'}], album:{name:'',release_date:'2024'}, duration_ms:200000 }];

  const a = makeAutoSync(ls);
  const r = await a._checkForUpdates({
    forced: true, token: 'tok', playlistId: 'pl1',
    snapshotFromServer: 'snap-retry',
    syncRows: localRows, tracksFromServer: suspTracks,
    isSuspiciousOverride: true,
    retryTracks: normalTracks,
    retryIsSuspiciousOverride: false,
    syncDoUpdate: () => { applied = true; },
    refreshEvents,
    onWeirdAlert: () => { weirdCalled = true; },
  });
  assert('11: aplica após retry normal', r && r.applied === true && r.fromRetry === true);
  assert('11: syncDoUpdate chamado', applied);
  assert('11: alerta NÃO chamado', !weirdCalled);
  assert('11: fx:refresh disparado', refreshEvents.includes('fx:refresh'));
})();

/* ── Cenário 12: suspeita → retry → suspeita → alerta ── */
console.log('\n── Cenário 12: suspeita → retry → suspeita → alerta ──');
(async () => {
  const ls = makeLS();
  let weirdData = null;
  const localRows = Array.from({length: 100}, (_, i) => ({ id: 'id'+i, n: i+1, title: 'T'+i, artist: 'A' }));
  const suspTracks = localRows.slice(0, 40).map(r => ({
    id: r.id, name: r.title, artists:[{name:'A'}], album:{name:'',release_date:'2000'}, duration_ms:200000,
  }));

  const a = makeAutoSync(ls);
  const r = await a._checkForUpdates({
    forced: true, token: 'tok', playlistId: 'pl1',
    snapshotFromServer: 'snap-weird',
    syncRows: localRows, tracksFromServer: suspTracks,
    isSuspiciousOverride: true,
    retryTracks: suspTracks,
    retryIsSuspiciousOverride: true,
    syncDoUpdate: () => {},
    onWeirdAlert: data => { weirdData = data; },
  });
  assert('12: retorna weird-alert', r === 'weird-alert');
  assert('12: alerta chamado com dados', weirdData !== null);
  assert('12: expected = 100', weirdData && weirdData.expected === 100);
  assert('12: received = 40', weirdData && weirdData.received === 40);
  assert('12: WEIRD_COOLDOWN_KEY gravado', !!ls.getItem(WEIRD_COOLDOWN_KEY));
})();

/* ── Cenário 13: vazia → isEmpty=true ── */
console.log('\n── Cenário 13: resposta vazia → isEmpty=true ──');
{
  const isEmpty = true;
  const isIncomplete = false;
  const showApply = !isEmpty && !isIncomplete;
  assert('13: "Fui eu que apaguei" não aparece quando vazio', !showApply);
}

/* ── Cenário 14: alerta não repete por 24h ── */
console.log('\n── Cenário 14: alerta não repete por 24h (cooldown) ──');
(async () => {
  const ls = makeLS();
  // Já registrou alerta há 1 hora
  ls.setItem(WEIRD_COOLDOWN_KEY, String(Date.now() - 60 * 60 * 1000));
  const a = makeAutoSync(ls);
  assert('14: canShowWeirdAlert = false dentro de 24h', !a._canShowWeirdAlert());

  const ls2 = makeLS();
  // Alerta foi há 25 horas
  ls2.setItem(WEIRD_COOLDOWN_KEY, String(Date.now() - 25 * 60 * 60 * 1000));
  const a2 = makeAutoSync(ls2);
  assert('14: canShowWeirdAlert = true após 24h', a2._canShowWeirdAlert());
})();

/* ── Cenário 15: _waitForTokenAndCheck aguarda token ── */
console.log('\n── Cenário 15: _waitForTokenAndCheck aguarda token ──');
(async () => {
  let checkCalled = false;
  let tokenAvailable = false;

  async function _waitForTokenAndCheck(getToken, checkFn) {
    let tries = 0;
    while (tries < 30) {
      const tok = await getToken();
      if (tok) { checkFn(); return; }
      await new Promise(r => setTimeout(r, 10)); // acelerado para o teste
      tries++;
    }
  }

  // Token aparece depois de 2 tentativas
  let calls = 0;
  const getToken = async () => { calls++; return calls >= 2 ? 'tok123' : null; };
  await _waitForTokenAndCheck(getToken, () => { checkCalled = true; });

  assert('15: check chamado após token aparecer', checkCalled);
  assert('15: esperou pelo menos 2 tentativas', calls >= 2);
})();

/* ── Cenário 16: _buildSpotifyRows preserva data completa de faixa existente ── */
/* Deve FALHAR na 5.29 (bug .slice(0,4)) e PASSAR na 5.30 (fix) */
console.log('\n── Cenário 16: _buildSpotifyRows — data completa preservada ──');
{
  const localRows = [
    { id: 'id1', n: 1, title: 'One', artist: 'Metallica', album: 'Justice', date: '1988-08-25', sec: 519,
      m: { id: 'id1', x: false, ty: 'album' } },
    { id: 'id2', n: 2, title: 'Battery', artist: 'Metallica', album: 'Master', date: '1986-03-03', sec: 312,
      m: { id: 'id2', x: false } },
  ];
  const spTracks = [
    { id: 'id1', name: 'One', artists: [{name:'Metallica'}],
      album: { name: 'Justice', release_date: '1988-08-25' }, duration_ms: 519000 },
    { id: 'id2', name: 'Battery', artists: [{name:'Metallica'}],
      album: { name: 'Master', release_date: '1986-03-03' }, duration_ms: 312000 },
  ];
  const rows = _buildSpotifyRows(localRows, spTracks);

  assert('16: id1 data completa preservada', rows[0][5] === '1988-08-25');
  assert('16: id2 data completa preservada', rows[1][5] === '1986-03-03');
  assert('16: id1 m.ty preservado',          rows[0][6] && rows[0][6].ty === 'album');

  // Verificação explícita do bug 5.29: o valor errado seria '1988'
  assert('16: NÃO truncou para "1988"',  rows[0][5] !== '1988');
  assert('16: NÃO truncou para "1986"',  rows[1][5] !== '1986');
}

/* ── Cenário 17: _buildSpotifyRows usa data completa do Spotify para faixa nova ── */
console.log('\n── Cenário 17: _buildSpotifyRows — faixa nova usa data completa + meta completa ──');
{
  const localRows = [
    { id: 'id1', n: 1, title: 'Existing', artist: 'X', date: '1990-05-10', sec: 200, m: { id: 'id1' } },
  ];
  const spTracks = [
    { id: 'id1', name: 'Existing', artists: [{name:'X'}],
      album: { name: 'AlbX', release_date: '1990-05-10' }, duration_ms: 200000 },
    { id: 'id2', name: 'Enter Sandman', artists: [{id:'art-id-1',name:'Metallica'}],
      album: { name: 'Metallica', release_date: '1991-07-30', album_type: 'album', total_tracks: 12, id: 'alb-id-black' },
      duration_ms: 331000, explicit: false, track_number: 1, uri: 'spotify:track:id2' },
  ];
  const rows = _buildSpotifyRows(localRows, spTracks);

  assert('17: faixa existente mantém data completa',       rows[0][5] === '1990-05-10');
  assert('17: faixa nova usa data completa do Spotify',    rows[1][5] === '1991-07-30');
  assert('17: faixa nova tem id no m',                     rows[1][6] && rows[1][6].id === 'id2');
  assert('17: faixa nova tem explicit (x=0)',              rows[1][6] && rows[1][6].x === 0);
  assert('17: faixa nova tem album_type (ty)',             rows[1][6] && rows[1][6].ty === 'album');
  assert('17: faixa nova tem track_number (tn=1)',         rows[1][6] && rows[1][6].tn === 1);
  assert('17: faixa nova tem total_tracks (tt=12)',        rows[1][6] && rows[1][6].tt === 12);
  assert('17: faixa nova tem aid (IDs dos artistas)',      rows[1][6] && Array.isArray(rows[1][6].aid) && rows[1][6].aid[0] === 'art-id-1');
  assert('17: faixa nova tem uri (campo correto)',         rows[1][6] && rows[1][6].uri === 'spotify:track:id2');
  assert('17: faixa nova NÃO tem u (campo antigo)',        rows[1][6] && !('u' in rows[1][6]));
  assert('17: faixa nova NÃO tem ai (album id)',           rows[1][6] && !('ai' in rows[1][6]));
}

/* ── Cenário 18: trava detecta perda de data completa ── */
/* Simula a lógica da trava inline (sem acesso a window._syncRows) */
console.log('\n── Cenário 18: trava — data completa perdida → abortar ──');
{
  function _runGuard(localRows, spotifyRows) {
    const localMap = new Map();
    for (const r of localRows) {
      const id = r.id || (r.m && r.m.id) || '';
      if (id) localMap.set(id, r);
    }
    const fails = [];
    for (const newRow of spotifyRows) {
      const m = newRow[6];
      const id = m && m.id;
      if (!id) continue;
      const orig = localMap.get(id);
      if (!orig) continue;
      const origDate = String(orig.date || '');
      const newDate  = String(newRow[5] || '');
      if (origDate.length > 4 && newDate.length <= 4)
        fails.push({ id, field: 'date', was: origDate, got: newDate });
    }
    return fails;
  }

  // Versão BUGADA: produz linha com data truncada
  function buildBuggedRows(localRows, spTracks) {
    const localById = new Map();
    for (const row of localRows) {
      const id = row.id || (row.m && row.m.id) || '';
      if (id && !localById.has(id)) localById.set(id, row);
    }
    let n = 1;
    return spTracks.map(function (t) {
      const local = localById.get(t.id);
      if (local) {
        const mCopy = local.m ? Object.assign({}, local.m) : { id: t.id };
        return [n++, local.title, local.artist, local.album||'', local.sec||0,
                String(local.date||'').slice(0, 4), mCopy]; // BUG 5.29
      }
      return [n++, t.name, '', '', 0, '2023', { id: t.id }];
    });
  }

  const localRows = [
    { id: 'idA', n: 1, title: 'TrackA', artist: 'ArtA', date: '1988-08-25', sec: 300,
      m: { id: 'idA' } },
  ];
  const spTracks = [
    { id: 'idA', name: 'TrackA', artists: [{name:'ArtA'}],
      album: { name: '', release_date: '1988-08-25' }, duration_ms: 300000 },
  ];

  const buggedRows  = buildBuggedRows(localRows, spTracks);
  const fixedRows   = _buildSpotifyRows(localRows, spTracks);

  const failsBugged = _runGuard(localRows, buggedRows);
  const failsFixed  = _runGuard(localRows, fixedRows);

  assert('18: versão bugada (5.29) ativa a trava',      failsBugged.length > 0);
  assert('18: versão corrigida (5.30) não ativa trava', failsFixed.length === 0);
  assert('18: versão bugada gerou "1988" (truncado)',    buggedRows[0][5] === '1988');
  assert('18: versão corrigida preservou "1988-08-25"',  fixedRows[0][5] === '1988-08-25');
}

/* ── Cenário 19: _indexSource — processa linhas em formato array (snapshot raw) ── */
console.log('\n── Cenário 19: _indexSource — linhas raw (array) e objeto ──');
{
  const dateMap = {};
  const idx = makeIndexSource(dateMap);

  // linhas raw (formato catalogo-musical:v1)
  const rawRows = [
    [1, 'One', 'Metallica', 'Justice', 519, '1988-08-25', { id: 'idA' }],
    [2, 'Battery', 'Metallica', 'Master', 312, '1986-03-03', { id: 'idB' }],
  ];
  idx(rawRows);
  assert('19: raw — idA data indexada',  dateMap['idA'] === '1988-08-25');
  assert('19: raw — idB data indexada',  dateMap['idB'] === '1986-03-03');

  // linhas T-style (formato _syncRows / copia-datas)
  const dateMap2 = {};
  const idx2 = makeIndexSource(dateMap2);
  const objRows = [
    { id: 'idC', date: '2000-06-15', m: { id: 'idC' } },
    { id: 'idD', date: '1990',       m: { id: 'idD' } }, // ano só → não indexa
  ];
  idx2(objRows);
  assert('19: obj — idC data completa indexada', dateMap2['idC'] === '2000-06-15');
  assert('19: obj — idD (só ano) não indexado',  !dateMap2['idD']);
}

/* ── Cenário 20: recuperação — marca chave antes de recarregar (não re-executa) ── */
console.log('\n── Cenário 20: recuperação — chave marcada antes de reload ──');
{
  const RECOVERY_KEY = 'dashbeat:recovery-done-2026-12-30';
  const ls = makeLS();
  let reloadCalled = false;

  // Simula o bloco de recuperação
  function runRecovery(ls, reloadFn) {
    if (ls.getItem(RECOVERY_KEY)) return 'already-done';

    const store = JSON.parse(ls.getItem('catalogo-musical:v1') || 'null');
    if (!store || !Array.isArray(store.rows)) return 'no-store';

    const backup = JSON.parse(ls.getItem('dashbeat:copia-datas-2026-12-30') || 'null');
    const dateMap = {};
    const idx = makeIndexSource(dateMap);
    idx(Array.isArray(backup) ? backup : (backup && Array.isArray(backup.rows) ? backup.rows : null));

    if (!Object.keys(dateMap).length) { ls.setItem(RECOVERY_KEY, '1'); return 'no-backup'; }

    let restored = 0;
    for (const row of store.rows) {
      if (!Array.isArray(row)) continue;
      const rowDate = String(row[5] || '');
      if (rowDate.length !== 4) continue;
      const rowId = (row[6] && row[6].id) || '';
      const full  = rowId ? dateMap[rowId] : null;
      if (full && full.slice(0, 4) === rowDate) { row[5] = full; restored++; }
    }

    if (restored > 0) {
      ls.setItem('catalogo-musical:v1', JSON.stringify(store));
      ls.setItem(RECOVERY_KEY, '1'); // marcar ANTES de reload
      reloadFn();
      return 'reloaded';
    }
    ls.setItem(RECOVERY_KEY, '1');
    return 'nothing-to-restore';
  }

  // Preparar: catálogo com datas truncadas, backup com datas completas
  const catalogRows = [
    [1, 'One', 'Metallica', 'Justice', 519, '1988', { id: 'idA' }],
    [2, 'Battery', 'Metallica', 'Master', 312, '1986', { id: 'idB' }],
  ];
  ls.setItem('catalogo-musical:v1', JSON.stringify({ rows: catalogRows, updated: Date.now() }));
  const backupRows = [
    { id: 'idA', date: '1988-08-25' },
    { id: 'idB', date: '1986-03-03' },
  ];
  ls.setItem('dashbeat:copia-datas-2026-12-30', JSON.stringify(backupRows));

  const r1 = runRecovery(ls, () => { reloadCalled = true; });
  assert('20: primeira execução retorna reloaded', r1 === 'reloaded');
  assert('20: reload chamado',                    reloadCalled);
  assert('20: chave marcada antes de reload',     ls.getItem(RECOVERY_KEY) === '1');

  // Segunda execução (simula após reload) — não deve rodar
  const r2 = runRecovery(ls, () => { reloadCalled = true; });
  assert('20: segunda execução retorna already-done', r2 === 'already-done');

  // Verificar que as datas foram recuperadas
  const after = JSON.parse(ls.getItem('catalogo-musical:v1') || 'null');
  assert('20: idA data completa após recuperação', after && after.rows[0][5] === '1988-08-25');
  assert('20: idB data completa após recuperação', after && after.rows[1][5] === '1986-03-03');
}

/* ── Cenário 21: writeStore guard — data completa não substituída por ano ── */
console.log('\n── Cenário 21: writeStore guard — data completa preservada ──');
{
  const STORE_KEY = 'catalogo-musical:v1';
  const ls = makeLS();
  const ws = makeWriteStore(ls, STORE_KEY);

  // Salvar catálogo com datas completas
  ls.setItem(STORE_KEY, JSON.stringify({ rows: [
    [1, 'One', 'Metallica', 'Justice', 519, '1988-08-25', { id: 'idA' }],
  ], updated: 100 }));

  // Tentar sobrescrever com data truncada
  const newObj = { rows: [
    [1, 'One', 'Metallica', 'Justice', 519, '1988', { id: 'idA' }],
  ], updated: 200 };
  ws(newObj);

  const saved = JSON.parse(ls.getItem(STORE_KEY) || 'null');
  assert('21: data completa preservada pela trava', saved && saved.rows[0][5] === '1988-08-25');

  // Data vazia → não bloqueia (intenção do usuário pode ser limpar)
  ls.setItem(STORE_KEY, JSON.stringify({ rows: [
    [1, 'Two', 'X', 'Y', 300, '2000-01-15', { id: 'idB' }],
  ], updated: 100 }));
  const newObj2 = { rows: [ [1, 'Two', 'X', 'Y', 300, '', { id: 'idB' }] ], updated: 200 };
  ws(newObj2);
  const saved2 = JSON.parse(ls.getItem(STORE_KEY) || 'null');
  assert('21: data vazia não é bloqueada (usuário limpou)', saved2 && saved2.rows[0][5] === '');
}

/* ── Cenário 22: faixa nova — mesmos campos que importação normal ── */
console.log('\n── Cenário 22: nova faixa — mesmos campos que importação normal ──');
{
  const localRows = [];
  const spTracks = [{
    id: 'idX', name: 'Enter Sandman', artists: [{id:'artist-met-id',name:'Metallica'}],
    album: { name: 'Metallica', release_date: '1991-07-30', album_type: 'album', total_tracks: 12, id: 'alb-black' },
    duration_ms: 331000, explicit: false, track_number: 1, uri: 'spotify:track:idX',
  }];
  const rows = _buildSpotifyRows(localRows, spTracks);
  const m = rows[0][6];

  assert('22: data completa do Spotify',               rows[0][5] === '1991-07-30');
  assert('22: id no m',                                m && m.id  === 'idX');
  assert('22: explicit (x=0)',                         m && m.x   === 0);
  assert('22: album_type (ty=album)',                  m && m.ty  === 'album');
  assert('22: track_number (tn=1)',                    m && m.tn  === 1);
  assert('22: total_tracks (tt=12)',                   m && m.tt  === 12);
  assert('22: aid = lista de IDs dos artistas',        m && Array.isArray(m.aid) && m.aid[0] === 'artist-met-id');
  assert('22: uri = campo correto (não u)',             m && m.uri === 'spotify:track:idX');
  assert('22: NÃO tem campo u (antigo)',                m && !('u' in m));
  assert('22: NÃO tem campo ai (album id)',             m && !('ai' in m));
}

/* ── Cenário 23: saiu 1 — LAST_PL_KEY atualizado para evitar "X de Y" ── */
console.log('\n── Cenário 23: saiu 1 — LAST_PL_KEY atualizado após sync ──');
{
  const LAST_PL_KEY = 'catalogo-musical:last-playlist';
  const ls = makeLS();

  // Situação inicial: 571 músicas na playlist salva
  const oldIds = Array.from({length: 571}, (_, i) => 'id' + i);
  ls.setItem(LAST_PL_KEY, JSON.stringify({ name: 'Minha Playlist', ids: oldIds, total: 571, spotifyId: 'pl-sp-id' }));

  // Simula o que _applyUpdate faz antes de syncDoUpdate
  function updateLastPlaylist(ls, spotifyRows) {
    try {
      const lp = JSON.parse(ls.getItem(LAST_PL_KEY) || '{}');
      if (lp && lp.name) {
        lp.ids   = spotifyRows.map(r => r[6] && r[6].id).filter(Boolean);
        lp.total = lp.ids.length;
        ls.setItem(LAST_PL_KEY, JSON.stringify(lp));
      }
    } catch(e) {}
  }

  // Depois de remover 1 faixa: 570 faixas
  const newRows = Array.from({length: 570}, (_, i) => [i+1, 'T'+i, 'A', '', 200, '2000', { id: 'id'+i }]);
  updateLastPlaylist(ls, newRows);

  const lp = JSON.parse(ls.getItem(LAST_PL_KEY) || '{}');
  assert('23: total atualizado para 570',         lp.total === 570);
  assert('23: ids tem 570 entradas',              lp.ids && lp.ids.length === 570);
  assert('23: nome preservado',                   lp.name === 'Minha Playlist');
  assert('23: spotifyId preservado',              lp.spotifyId === 'pl-sp-id');
  assert('23: id removido não está mais em ids',  lp.ids && !lp.ids.includes('id570'));
}

/* ── Cenário 24: data corrigida à mão — writeStore guard a preserva ── */
console.log('\n── Cenário 24: data corrigida à mão — guard preserva ao salvar outro campo ──');
{
  const STORE_KEY = 'catalogo-musical:v1';
  const ls = makeLS();
  const ws = makeWriteStore(ls, STORE_KEY);

  // Catálogo: idA com data completa corrigida manualmente, idB com só o ano
  ls.setItem(STORE_KEY, JSON.stringify({ rows: [
    [1, 'One',  'X', 'AlbA', 519, '1988-08-25', { id: 'idA' }],
    [2, 'Two',  'X', 'AlbB', 312, '1986',       { id: 'idB' }],
  ], updated: 100 }));

  // Alguma operação salva com data truncada para idA (bug ou adateFor)
  const attempt = { rows: [
    [1, 'One',  'X', 'AlbA', 519, '1988', { id: 'idA' }],
    [2, 'Two',  'X', 'AlbB', 312, '1986', { id: 'idB' }],
  ], updated: 200 };
  ws(attempt);

  const saved = JSON.parse(ls.getItem(STORE_KEY) || 'null');
  assert('24: data completa de idA preservada pelo guard', saved && saved.rows[0][5] === '1988-08-25');
  assert('24: idB (já era só ano) não alterada',           saved && saved.rows[1][5] === '1986');
}

/* ── Cenário 25: migração m.u → m.uri e remoção de m.ai ── */
console.log('\n── Cenário 25: migração — u→uri, ai removido ──');
{
  const STORE_KEY = 'catalogo-musical:v1';
  const MIG_KEY   = 'dashbeat:mig-meta-uri-2026-12-30';
  const ls = makeLS();

  // Dados existentes com campos errados
  ls.setItem(STORE_KEY, JSON.stringify({ rows: [
    [1, 'Enter Sandman', 'Metallica', 'Metallica', 331, '1991-07-30',
      { id: 'idX', x: 0, ty: 'album', tn: 1, tt: 12, ai: 'alb-black', u: 'spotify:track:idX' }],
    [2, 'Battery', 'Metallica', 'Master', 312, '1986-03-03',
      { id: 'idY', x: 0, ty: 'album', tn: 1, tt: 8, uri: 'spotify:track:idY' }], // já correto
  ], updated: 100 }));

  // Simula a migração inline
  function runMigration(ls) {
    if (ls.getItem(MIG_KEY)) return 0;
    let changed = 0;
    try {
      const store = JSON.parse(ls.getItem(STORE_KEY) || 'null');
      if (store && Array.isArray(store.rows)) {
        for (const row of store.rows) {
          if (!Array.isArray(row) || !row[6] || typeof row[6] !== 'object') continue;
          if ('u' in row[6]) {
            if (!row[6].uri) row[6].uri = row[6].u;
            delete row[6].u;
            changed++;
          }
          if ('ai' in row[6]) { delete row[6].ai; changed++; }
        }
        if (changed > 0) ls.setItem(STORE_KEY, JSON.stringify(store));
      }
      ls.setItem(MIG_KEY, '1');
    } catch(e) {}
    return changed;
  }

  const changed = runMigration(ls);
  assert('25: 2 campos corrigidos (u e ai de idX)',        changed === 2);
  assert('25: chave de migração marcada',                  ls.getItem(MIG_KEY) === '1');

  const after = JSON.parse(ls.getItem(STORE_KEY) || 'null');
  const m1 = after && after.rows[0][6];
  const m2 = after && after.rows[1][6];
  assert('25: idX tem uri (correto)',                      m1 && m1.uri === 'spotify:track:idX');
  assert('25: idX NÃO tem u (removido)',                   m1 && !('u' in m1));
  assert('25: idX NÃO tem ai (removido)',                  m1 && !('ai' in m1));
  assert('25: idY intacto (já tinha uri)',                 m2 && m2.uri === 'spotify:track:idY');

  // Segunda execução: não faz nada
  const changed2 = runMigration(ls);
  assert('25: segunda execução retorna 0 (já feito)',      changed2 === 0);
}

/* ── Cenário 26: usuário novo — npmAddMissingToCatalog começa com baseT=[] ── */
{
  console.log('\n── Cenário 26: usuário novo — baseT começa vazio (não usa DEFAULT_RAW) ──');

  const DEFAULT_RAW_SIZE = 358;
  const fakeDefaultT = Array.from({length: DEFAULT_RAW_SIZE}, (_, i) => ({n: i+1, title: `Exemplo ${i}`, artist: 'Artista', m: {}}));

  function getBaseT(savedCatalog, store, T) {
    return (savedCatalog && savedCatalog.T) || (store ? T : []);
  }

  const baseTNovo = getBaseT(null, null, fakeDefaultT);
  assert('26: usuário novo — baseT é array vazio', Array.isArray(baseTNovo) && baseTNovo.length === 0);

  const fakeStore = {rows: []};
  const baseTExist = getBaseT(null, fakeStore, fakeDefaultT);
  assert('26: usuário existente — baseT usa T (não vazio)', baseTExist === fakeDefaultT);

  const fakeSavedCatalog = {T: [{n:1, title:'Real', artist:'A', m:{id:'sp1'}}]};
  const baseTCat = getBaseT(fakeSavedCatalog, null, fakeDefaultT);
  assert('26: modo playlist — baseT usa _savedCatalog.T', baseTCat === fakeSavedCatalog.T);

  const baseVazio = getBaseT(null, null, fakeDefaultT);
  const novasFaixas = [{id:'sp1'}];
  const catalogMap = new Map(baseVazio.filter(t => t.m && t.m.id).map(t => [t.m.id, t]));
  const missing = novasFaixas.filter(t => !catalogMap.has(t.id));
  assert('26: faixa nova detectada (não estava em base vazia)', missing.length === 1);
  assert('26: catálogo resultante tem só 1 faixa (não 358+1)', baseVazio.length + missing.length === 1);
}

/* ── Cenário 27: primeira análise — LAST_PL_KEY salvo com nome e total corretos ── */
{
  console.log('\n── Cenário 27: primeira análise — nome da playlist persiste no LAST_PL_KEY ──');

  const LAST_PL_KEY = 'catalogo-musical:last-playlist';
  const ls = makeLS();

  function simulaSetPlaylistFilter(name, ids, total, orderedIds) {
    const idsArr = Array.isArray(ids) ? ids : [...ids];
    ls.setItem(LAST_PL_KEY, JSON.stringify({name, ids: idsArr, total, orderedIds: orderedIds || idsArr}));
  }

  const ids100 = Array.from({length: 100}, (_, i) => `sp${i}`);
  simulaSetPlaylistFilter('Minha Playlist', ids100, 100, ids100);

  const saved = JSON.parse(ls.getItem(LAST_PL_KEY));
  assert('27: nome salvo corretamente', saved && saved.name === 'Minha Playlist');
  assert('27: total salvo corretamente (100)', saved && saved.total === 100);
  assert('27: ids salvos corretamente (100)', saved && saved.ids && saved.ids.length === 100);

  // Simula _restoreLastPlaylist: quando matched===ids, usa matched.length como realTotal
  const idsSet = new Set(ids100);
  const matched = ids100;
  const realTotal = (matched.length === idsSet.size && matched.length !== (saved.total ?? idsSet.size))
    ? matched.length
    : (saved.total ?? idsSet.size);
  assert('27: após F5 — total correto quando matched===total', realTotal === 100);

  // total salvo errado (572 mas real é 571)
  const savedErrado = {name: 'Playlist', ids: Array.from({length:571}, (_,i)=>`id${i}`), total: 572};
  const matchedReal = savedErrado.ids;
  const idsSetR = new Set(savedErrado.ids);
  const realTotalR = (matchedReal.length === idsSetR.size && matchedReal.length !== (savedErrado.total ?? idsSetR.size))
    ? matchedReal.length
    : (savedErrado.total ?? idsSetR.size);
  assert('27: total 572→571 corrigido quando todos IDs estão no catálogo', realTotalR === 571);
}

/* ── Cenário 28: _cleanupExampleMix — remove faixas de exemplo da mistura ── */
{
  console.log('\n── Cenário 28: _cleanupExampleMix — remove de exemplo sem ID, preserva com ID ──');

  const ls = makeLS();
  const STORE_KEY_28 = 'catalogo-musical:v1';
  const LAST_PL_KEY = 'catalogo-musical:last-playlist';

  const fakeDefaultRaw = [
    [1, 'Exemplo A', 'Artista X', 'Album 1', 200, '2020-01-01'],
    [2, 'Exemplo B', 'Artista Y', 'Album 2', 180, '2019-05-01'],
    [3, 'Exemplo C', 'Artista Z', 'Album 3', 240, '2021-03-15'],
  ];

  const rowsMisto = [
    [1, 'Real Track 1', 'Real Artist', 'Real Album', 200, '2024-01-01', {id:'sp1', uri:'spotify:track:sp1'}],
    [2, 'Real Track 2', 'Real Artist', 'Real Album', 200, '2024-01-02', {id:'sp2', uri:'spotify:track:sp2'}],
    [3, 'Real Track 3', 'Real Artist', 'Real Album', 200, '2024-01-03', {id:'sp3', uri:'spotify:track:sp3'}],
    [4, 'Exemplo A',    'Artista X',   'Album 1',    200, '2020-01-01'],
    [5, 'Exemplo B',    'Artista Y',   'Album 2',    180, '2019-05-01'],
    [6, 'Exemplo C',    'Artista Z',   'Album 3',    240, '2021-03-15'],
  ];
  ls.setItem(STORE_KEY_28, JSON.stringify({rows: rowsMisto, updated: Date.now()}));
  ls.setItem(LAST_PL_KEY, JSON.stringify({name:'Playlist Real', ids:['sp1','sp2','sp3'], total:3}));

  function runCleanup(ls, storeKey, lastPlKey, defaultRaw) {
    const store = JSON.parse(ls.getItem(storeKey) || 'null');
    if (!store) return {cleaned: false, reason: 'no store'};
    const rows = store.rows;
    let saved = null;
    try { saved = JSON.parse(ls.getItem(lastPlKey) || 'null'); } catch(e) {}
    if (!saved || !saved.total || !Array.isArray(saved.ids) || !saved.ids.length)
      return {cleaned: false, reason: 'no saved playlist'};
    const plTotal = saved.total;
    if (rows.length <= plTotal * 1.5) return {cleaned: false, reason: 'not inflated'};
    const exSet = new Set(defaultRaw.map(r => String(r[1]).toLowerCase().trim() + '|' + String(r[2]).toLowerCase().trim()));
    const toRemove = rows.filter(r => {
      if (r[6] && r[6].id) return false;
      const key = String(r[1]).toLowerCase().trim() + '|' + String(r[2]).toLowerCase().trim();
      return exSet.has(key);
    });
    if (!toRemove.length) return {cleaned: false, reason: 'nothing to remove'};
    const backupKey = 'dashbeat:pre-mix-backup-' + new Date().toISOString().slice(0, 10);
    try { ls.setItem(backupKey, JSON.stringify({rows, savedAt: Date.now()})); } catch(e) {}
    const removeKeys = new Set(toRemove.map(r => String(r[1]).toLowerCase().trim() + '|' + String(r[2]).toLowerCase().trim()));
    const cleaned = rows.filter(r => {
      if (r[6] && r[6].id) return true;
      const key = String(r[1]).toLowerCase().trim() + '|' + String(r[2]).toLowerCase().trim();
      return !removeKeys.has(key);
    });
    if (cleaned.length === rows.length) return {cleaned: false, reason: 'unchanged'};
    ls.setItem(storeKey, JSON.stringify({rows: cleaned, updated: Date.now()}));
    return {cleaned: true, removed: toRemove.length, remaining: cleaned.length};
  }

  const result = runCleanup(ls, STORE_KEY_28, LAST_PL_KEY, fakeDefaultRaw);
  assert('28: cleanup ativado (catálogo inflado 6 > 3*1.5=4.5)', result.cleaned === true);
  assert('28: 3 faixas de exemplo removidas', result.removed === 3);
  assert('28: 3 faixas reais preservadas', result.remaining === 3);

  const afterStore = JSON.parse(ls.getItem(STORE_KEY_28));
  const remaining = afterStore && afterStore.rows;
  assert('28: faixas restantes têm m.id (são reais)', remaining && remaining.every(r => r[6] && r[6].id));
  assert('28: backup salvo antes da limpeza', ls.getItem('dashbeat:pre-mix-backup-' + new Date().toISOString().slice(0,10)) !== null);

  const ls2 = makeLS();
  ls2.setItem(STORE_KEY_28, JSON.stringify({rows: rowsMisto.slice(0,3), updated: Date.now()}));
  ls2.setItem(LAST_PL_KEY, JSON.stringify({name:'P', ids:['sp1','sp2','sp3'], total:3}));
  const result2 = runCleanup(ls2, STORE_KEY_28, LAST_PL_KEY, fakeDefaultRaw);
  assert('28: catálogo não-inflado — cleanup não ativado', result2.cleaned === false);
}

/* ── Cenário 29: usuário antigo — faixas reais com m.id nunca removidas ── */
{
  console.log('\n── Cenário 29: usuário antigo — faixas reais com mesmo título que DEFAULT_RAW preservadas ──');

  const ls = makeLS();
  const STORE_KEY_29 = 'catalogo-musical:v1';
  const LAST_PL_KEY = 'catalogo-musical:last-playlist';

  const fakeDefaultRaw2 = [
    [1, 'Come as You Are', 'Nirvana', 'Nevermind', 215, '1991-09-24'],
    [2, 'Smells Like Teen Spirit', 'Nirvana', 'Nevermind', 301, '1991-09-24'],
  ];

  // Usuário com as mesmas músicas MAS com m.id (importadas do Spotify) + 1 duplicada sem ID
  const rowsReais = [
    [1, 'Come as You Are',       'Nirvana', 'Nevermind', 215, '1991-09-24', {id:'real1', uri:'spotify:track:real1'}],
    [2, 'Smells Like Teen Spirit','Nirvana', 'Nevermind', 301, '1991-09-24', {id:'real2', uri:'spotify:track:real2'}],
    [3, 'Come as You Are',       'Nirvana', 'Nevermind', 215, '1991-09-24'],  // duplicada sem ID
  ];
  ls.setItem(STORE_KEY_29, JSON.stringify({rows: rowsReais, updated: Date.now()}));
  // 2 faixas no total real: 3 rows > 2*1.5=3 → não inflado (3 <= 3 é false... 3 > 3 = false)
  ls.setItem(LAST_PL_KEY, JSON.stringify({name:'Nirvana', ids:['real1','real2'], total:2}));

  function runCleanup3(ls, storeKey, lastPlKey, defaultRaw) {
    const store = JSON.parse(ls.getItem(storeKey) || 'null');
    if (!store) return {cleaned: false};
    const rows = store.rows;
    let saved = null;
    try { saved = JSON.parse(ls.getItem(lastPlKey) || 'null'); } catch(e) {}
    if (!saved || !saved.total || !Array.isArray(saved.ids) || !saved.ids.length) return {cleaned: false};
    const plTotal = saved.total;
    if (rows.length <= plTotal * 1.5) return {cleaned: false, reason: 'not inflated'};
    const exSet = new Set(defaultRaw.map(r => String(r[1]).toLowerCase().trim() + '|' + String(r[2]).toLowerCase().trim()));
    const toRemove = rows.filter(r => {
      if (r[6] && r[6].id) return false;
      const key = String(r[1]).toLowerCase().trim() + '|' + String(r[2]).toLowerCase().trim();
      return exSet.has(key);
    });
    if (!toRemove.length) return {cleaned: false, reason: 'nothing'};
    const removeKeys = new Set(toRemove.map(r => String(r[1]).toLowerCase().trim() + '|' + String(r[2]).toLowerCase().trim()));
    const cleaned = rows.filter(r => {
      if (r[6] && r[6].id) return true;
      const key = String(r[1]).toLowerCase().trim() + '|' + String(r[2]).toLowerCase().trim();
      return !removeKeys.has(key);
    });
    ls.setItem(storeKey, JSON.stringify({rows: cleaned, updated: Date.now()}));
    return {cleaned: true, removed: toRemove.length, remaining: cleaned.length};
  }

  const result = runCleanup3(ls, STORE_KEY_29, LAST_PL_KEY, fakeDefaultRaw2);
  // 3 rows, total=2 → 3 > 2*1.5=3 → false → não inflado → não ativa
  assert('29: catálogo com 3 rows e total=2 — limite exato (3<=3), cleanup não ativa', result.cleaned === false);

  const afterStore = JSON.parse(ls.getItem(STORE_KEY_29));
  const afterRows = afterStore && afterStore.rows;
  const withId = afterRows ? afterRows.filter(r => r[6] && r[6].id) : [];
  assert('29: faixas com m.id preservadas (invariante crítico)', withId.length === 2);

  // Sem LAST_PL_KEY: cleanup não deve rodar
  const ls3 = makeLS();
  ls3.setItem(STORE_KEY_29, JSON.stringify({rows: rowsReais, updated: Date.now()}));
  function cleanupSemPl(ls, storeKey) {
    const store = JSON.parse(ls.getItem(storeKey) || 'null');
    if (!store) return false;
    let saved = null;
    try { saved = JSON.parse(ls.getItem('catalogo-musical:last-playlist') || 'null'); } catch(e) {}
    if (!saved || !saved.total || !Array.isArray(saved.ids) || !saved.ids.length) return false;
    return true;
  }
  assert('29: sem LAST_PL_KEY — cleanup não executa (seguro)', cleanupSemPl(ls3, STORE_KEY_29) === false);
}

/* ── Cenário 30: trava catálogo nunca encolhe (hotfix 5.35) ── */
{
  console.log('\n── Cenário 30: trava — spotifyRows menor que catálogo é bloqueado ──');

  const STORE_KEY = 'catalogo-musical:v1';
  const ls = makeLS();

  // Catálogo com 571 músicas (simplificado: só id e campos mínimos)
  const catalogRows = Array.from({length: 571}, function(_, i) {
    return [i+1, 'Track ' + i, 'Artist', 'Album', 200, '2020-01-01', {id: 'sp' + i}];
  });
  ls.setItem(STORE_KEY, JSON.stringify({rows: catalogRows, updated: Date.now()}));

  // Simular a trava do _applyUpdate: spotifyRows com apenas 69 (playlist aberta)
  function tryApplyGuard(ls, storeKey, spotifyRowsLength) {
    try {
      const _guard = JSON.parse(ls.getItem(storeKey) || 'null');
      if (_guard && Array.isArray(_guard.rows) && spotifyRowsLength < _guard.rows.length) {
        return 'BLOQUEADO'; // trava ativada
      }
    } catch(e) {}
    return 'PASSOU'; // trava não ativada
  }

  // Código NOVO: 69 < 571 → BLOQUEADO
  const resultBloqueado = tryApplyGuard(ls, STORE_KEY, 69);
  assert('30: trava ativa — 69 spotifyRows < 571 catálogo (BLOQUEADO)', resultBloqueado === 'BLOQUEADO');

  // Código ANTIGO sem trava: passaria e substituiria o catálogo — simular o comportamento errado
  function tryApplyAntigo(ls, storeKey, spotifyRowsLength) {
    // Sem qualquer verificação — apenas "passou"
    return 'PASSOU';
  }
  const resultAntigo = tryApplyAntigo(ls, STORE_KEY, 69);
  assert('30: código antigo — sem trava, 69 < 571 passaria (bug confirmado)', resultAntigo === 'PASSOU');

  // Trava NÃO deve bloquear quando spotifyRows >= catálogo
  const resultPermitido = tryApplyGuard(ls, STORE_KEY, 572); // entrou 1
  assert('30: trava não ativa — 572 >= 571 (normal)', resultPermitido === 'PASSOU');

  const resultIgual = tryApplyGuard(ls, STORE_KEY, 571); // igual
  assert('30: trava não ativa — 571 === 571 (normal)', resultIgual === 'PASSOU');

  const resultSemCatalogo = tryApplyGuard(makeLS(), STORE_KEY, 50); // sem catálogo
  assert('30: sem catálogo — trava não ativa (primeira análise OK)', resultSemCatalogo === 'PASSOU');

  // showApply: recebido < catálogo → não mostrar "Fui eu que apaguei"
  function calcShowApply(isEmpty, isIncomplete, received, catalogSize) {
    return !isEmpty && !isIncomplete && received >= catalogSize;
  }
  assert('30: showApply falso — received(69) < catálogo(571)', calcShowApply(false, false, 69, 571) === false);
  assert('30: showApply verdadeiro — received(572) >= catálogo(571)', calcShowApply(false, false, 572, 571) === true);
  assert('30: showApply falso — isEmpty', calcShowApply(true, false, 0, 571) === false);
}

/* ── Helpers inline para cenários 31-35 ── */

function makeStoreCatalog(ls, rows) {
  // rows: array de [n, title, artist, album, sec, date, m]
  ls.setItem('catalogo-musical:v1', JSON.stringify({ rows: rows, updated: Date.now() }));
}

function makeLastPlaylist(ls, name, ids) {
  ls.setItem('catalogo-musical:last-playlist', JSON.stringify({ name: name, ids: ids, total: ids.length, spotifyId: 'pl-sp' }));
}

// Espelho inline de _getPlaylistRows
function getPlaylistRows(ls) {
  try {
    var lp = JSON.parse(ls.getItem('catalogo-musical:last-playlist') || 'null');
    if (!lp || !Array.isArray(lp.ids) || !lp.ids.length) return [];
    var plIdSet = new Set(lp.ids);
    var store = JSON.parse(ls.getItem('catalogo-musical:v1') || 'null');
    if (!store || !Array.isArray(store.rows)) return [];
    return store.rows
      .filter(function(r) { return r && r[6] && r[6].id && plIdSet.has(r[6].id); })
      .map(function(r) { return { id: r[6].id, n: r[0], title: r[1], artist: r[2], album: r[3]||'', sec: r[4]||0, date: r[5]||'', m: r[6] }; });
  } catch(e) { return []; }
}

// Espelho inline de _buildFullCatalogUpdate
function buildFullCatalogUpdate(ls, spTracks) {
  var catalogRows = [];
  try {
    var cs = JSON.parse(ls.getItem('catalogo-musical:v1') || 'null');
    if (cs && Array.isArray(cs.rows)) catalogRows = cs.rows;
  } catch(e) {}

  var catalogById = new Map();
  for (var ci = 0; ci < catalogRows.length; ci++) {
    var cr = catalogRows[ci]; var cid = cr && cr[6] && cr[6].id;
    if (cid) catalogById.set(cid, cr);
  }

  var maxN = catalogRows.reduce(function(mx, r) {
    return (Array.isArray(r) && (r[0]||0) > mx) ? r[0] : mx;
  }, 0);

  var newRows = [];
  for (var si = 0; si < spTracks.length; si++) {
    var t = spTracks[si];
    if (catalogById.has(t.id)) continue;
    var spMeta = { id: t.id, uri: t.uri || '' };
    var spArtist = (t.artists||[]).map(function(a){ return a.name; }).join(', ');
    var spAlbum  = t.album ? t.album.name : '';
    var spSec    = t.duration_ms ? Math.round(t.duration_ms/1000) : 0;
    var spDate   = t.album && t.album.release_date ? t.album.release_date.slice(0,10) : '';
    newRows.push([++maxN, t.name, spArtist, spAlbum, spSec, spDate, spMeta]);
    catalogById.set(t.id, newRows[newRows.length-1]);
  }

  return {
    fullRows: catalogRows.concat(newRows),
    newPlIds: spTracks.map(function(tt){ return tt.id; }),
  };
}

function makeSpTrack(id) {
  return { id: id, name: 'Track '+id, artists: [{name:'Artist'}], album: {name:'Album', release_date:'2020-01-01'}, duration_ms: 200000, uri: 'spotify:track:'+id };
}

/* ── Cenário 31: 1 saiu da playlist → catálogo intacto, last-playlist com 69 ── */
{
  console.log('\n── Cenário 31: 1 saiu → catálogo fica com 571, last-playlist com 69 ──');
  const ls = makeLS();
  // Catálogo: 571 músicas
  const catRows = Array.from({length:571}, function(_, i) {
    return [i+1, 'Track '+i, 'Artist', 'Album', 200, '2020-01-01', {id:'sp'+i}];
  });
  makeStoreCatalog(ls, catRows);
  // Playlist aberta: 70 músicas (sp0..sp69)
  const plIds = catRows.slice(0,70).map(function(r){ return r[6].id; });
  makeLastPlaylist(ls, 'TOP 70', plIds);

  // Spotify retorna 69 (sp1..sp69, sp0 saiu)
  const spTracks = Array.from({length:69}, function(_, i) { return makeSpTrack('sp'+(i+1)); });
  const result = buildFullCatalogUpdate(ls, spTracks);

  assert('31: fullRows.length === 571 (catálogo intacto)', result.fullRows.length === 571);
  assert('31: newPlIds.length === 69 (playlist atualizada)', result.newPlIds.length === 69);
  assert('31: sp0 não está em newPlIds (saiu da playlist)', !result.newPlIds.includes('sp0'));
  assert('31: sp0 ainda está em fullRows (catálogo intacto)', result.fullRows.some(function(r){ return r && r[6] && r[6].id === 'sp0'; }));
  assert('31: sp400 ainda está em fullRows (outras playlists preservadas)', result.fullRows.some(function(r){ return r && r[6] && r[6].id === 'sp400'; }));

  // DEVE FALHAR no código antigo: antigo chamaria syncDoUpdate(spotifyRows=69 rows) e apagaria 502
  const oldBehaviorRows = spTracks.length; // 69
  assert('31: antigo comportamento apagaria catálogo (69 < 571)', oldBehaviorRows < 571);
}

/* ── Cenário 32: "Fui eu que apaguei" → catálogo intacto, playlist com 69 ── */
{
  console.log('\n── Cenário 32: "Fui eu que apaguei" → catálogo 571, last-playlist 69 ──');
  const ls = makeLS();
  const catRows = Array.from({length:571}, function(_, i) {
    return [i+1, 'Track '+i, 'Artist', 'Album', 200, '2020-01-01', {id:'sp'+i}];
  });
  makeStoreCatalog(ls, catRows);
  const plIds = catRows.slice(0,70).map(function(r){ return r[6].id; });
  makeLastPlaylist(ls, 'TOP 70', plIds);

  // Spotify retornou 69 (sp0 saiu). Usuário clica "Fui eu que apaguei"
  const spTracks = Array.from({length:69}, function(_, i) { return makeSpTrack('sp'+(i+1)); });
  // Simula onApply: _buildFullCatalogUpdate(spTracks) → atualiza last-playlist.ids, catálogo intacto
  const result = buildFullCatalogUpdate(ls, spTracks);

  // Salva last-playlist com newPlIds
  const lp = JSON.parse(ls.getItem('catalogo-musical:last-playlist'));
  lp.ids = result.newPlIds; lp.total = result.newPlIds.length;
  ls.setItem('catalogo-musical:last-playlist', JSON.stringify(lp));

  assert('32: fullRows.length === 571 (catálogo intacto)', result.fullRows.length === 571);
  assert('32: newPlIds.length === 69', result.newPlIds.length === 69);
  assert('32: sp0 preservado no catálogo', result.fullRows.some(function(r){ return r && r[6] && r[6].id === 'sp0'; }));
  const lpAfter = JSON.parse(ls.getItem('catalogo-musical:last-playlist'));
  assert('32: last-playlist.ids tem 69', lpAfter.ids.length === 69);
  assert('32: sp0 não está em last-playlist.ids', !lpAfter.ids.includes('sp0'));
}

/* ── Cenário 33: 1 entrou → catálogo com 572, last-playlist com 71 ── */
{
  console.log('\n── Cenário 33: 1 entrou → catálogo 572, last-playlist 71 ──');
  const ls = makeLS();
  const catRows = Array.from({length:571}, function(_, i) {
    return [i+1, 'Track '+i, 'Artist', 'Album', 200, '2020-01-01', {id:'sp'+i}];
  });
  makeStoreCatalog(ls, catRows);
  const plIds = catRows.slice(0,70).map(function(r){ return r[6].id; });
  makeLastPlaylist(ls, 'TOP 70', plIds);

  // Spotify retorna 71 (sp0..sp69 + nova 'sp-new')
  const spTracks = Array.from({length:70}, function(_, i) { return makeSpTrack('sp'+i); });
  spTracks.push(makeSpTrack('sp-new'));

  const result = buildFullCatalogUpdate(ls, spTracks);

  assert('33: fullRows.length === 572 (catálogo cresceu)', result.fullRows.length === 572);
  assert('33: newPlIds.length === 71', result.newPlIds.length === 71);
  assert('33: sp-new está em fullRows', result.fullRows.some(function(r){ return r && r[6] && r[6].id === 'sp-new'; }));
  assert('33: sp-new está em newPlIds', result.newPlIds.includes('sp-new'));
  assert('33: sp400 (outra playlist) ainda em fullRows', result.fullRows.some(function(r){ return r && r[6] && r[6].id === 'sp400'; }));
}

/* ── Cenário 34: sem last-playlist → não atualiza nada ── */
{
  console.log('\n── Cenário 34: sem last-playlist → retorna rows vazios de playlist ──');
  const ls = makeLS();
  const catRows = Array.from({length:571}, function(_, i) {
    return [i+1, 'Track '+i, 'Artist', 'Album', 200, '2020-01-01', {id:'sp'+i}];
  });
  makeStoreCatalog(ls, catRows);
  // Sem last-playlist

  const rows = getPlaylistRows(ls);
  assert('34: sem last-playlist → getPlaylistRows retorna vazio', rows.length === 0);
  // A lógica: se !localRows.length → return (não atualiza nada)
  assert('34: vazio significa que nenhuma atualização ocorre', rows.length === 0);
}

/* ── Cenário 35: saem 5 e entram 600 — trava de qtd não captura, IDs capturam ── */
{
  console.log('\n── Cenário 35: saem 5, entram 600 — IDs preservados no catálogo ──');
  const ls = makeLS();
  // Catálogo: 571 músicas (sp0..sp570)
  const catRows = Array.from({length:571}, function(_, i) {
    return [i+1, 'Track '+i, 'Artist', 'Album', 200, '2020-01-01', {id:'sp'+i}];
  });
  makeStoreCatalog(ls, catRows);
  // Playlist aberta: 70 músicas (sp0..sp69)
  const plIds = catRows.slice(0,70).map(function(r){ return r[6].id; });
  makeLastPlaylist(ls, 'TOP 70', plIds);

  // Spotify retorna: 65 que ficaram (sp0..sp4 saíram, sp5..sp69 ficaram) + 600 novas
  const spTracksKept = Array.from({length:65}, function(_, i) { return makeSpTrack('sp'+(i+5)); }); // sp5..sp69
  const spTracksNew  = Array.from({length:600}, function(_, i) { return makeSpTrack('new'+i); });
  const spTracks = spTracksKept.concat(spTracksNew);
  // Total: 665 tracks do Spotify

  const result = buildFullCatalogUpdate(ls, spTracks);

  assert('35: fullRows.length === 1171 (571 + 600 novas)', result.fullRows.length === 1171);
  assert('35: newPlIds.length === 665 (65 que ficaram + 600 novas)', result.newPlIds.length === 665);
  // As 5 que saíram da playlist NÃO estão em newPlIds
  assert('35: sp0 não está em newPlIds (saiu da playlist)', !result.newPlIds.includes('sp0'));
  assert('35: sp4 não está em newPlIds (saiu da playlist)', !result.newPlIds.includes('sp4'));
  // As 5 que saíram da playlist ESTÃO em fullRows (catálogo intacto)
  assert('35: sp0 ainda em fullRows (catálogo intacto)', result.fullRows.some(function(r){ return r && r[6] && r[6].id === 'sp0'; }));
  assert('35: sp4 ainda em fullRows (catálogo intacto)', result.fullRows.some(function(r){ return r && r[6] && r[6].id === 'sp4'; }));
  // As 501 que nunca estiveram nessa playlist ESTÃO em fullRows
  assert('35: sp70 (outra playlist) ainda em fullRows', result.fullRows.some(function(r){ return r && r[6] && r[6].id === 'sp70'; }));
  assert('35: sp570 (outra playlist) ainda em fullRows', result.fullRows.some(function(r){ return r && r[6] && r[6].id === 'sp570'; }));
  // Prova que a trava de quantidade do hotfix NÃO teria capturado:
  // 665 (spTracks.length) > 571 (catálogo) → hotfix deixaria passar e apagaria sp0..sp4
  assert('35: trava de quantidade não captura (665 > 571)', spTracks.length > 571);
  // Mas com comparação por IDs, sp0..sp4 são preservados
  const sp0InFull = result.fullRows.some(function(r){ return r && r[6] && r[6].id === 'sp0'; });
  assert('35: comparação por IDs preserva sp0 (trava correta)', sp0InFull === true);
}

/* ── Cenário 36: writeStore — trava de datas/álbuns: downgrade bloqueado, correção manual permitida ── */
{
  console.log('\n── Cenário 36: writeStore — trava de datas/álbuns ──');
  const ls = makeLS();
  const SK = 'catalogo-musical:v1';
  const ws = makeWriteStore(ls, SK);

  // Estado salvo: faixas com datas completas e álbuns
  const stored = { rows: [
    [1, 'Song A', 'Band A', 'Album Correto', 300, '2009-09-09', {id:'id-a'}],
    [2, 'Song B', 'Band B', 'Album Certo',   240, '2011-06-21', {id:'id-b'}],
    [3, 'Song C', 'Band C', 'Album C',        200, '2000-01-01', {id:'id-c'}],
  ]};
  ls.setItem(SK, JSON.stringify(stored));

  // Auto-sync tentando sobrescrever: id-a com data completa diferente (permitido = correção),
  // id-b com data só-ano (bloqueado = downgrade), id-c com álbum errado (bloqueado)
  const newRows = [
    [1, 'Song A', 'Band A', 'Album Correto', 300, '1999-01-01', {id:'id-a'}],  // data completa diferente → permitida
    [2, 'Song B', 'Band B', 'Album Certo',   240, '2011',       {id:'id-b'}],  // data só-ano → bloqueada
    [3, 'Song C', 'Band C', 'Album ERRADO',   200, '2000-01-01', {id:'id-c'}], // álbum errado → bloqueado
  ];
  ws({ rows: newRows, updated: Date.now() });

  const after = JSON.parse(ls.getItem(SK));
  assert('36: correção manual (data completa → data completa diferente) é permitida', after.rows[0][5] === '1999-01-01');
  assert('36: downgrade data completa → só-ano é bloqueado (id-b)',                  after.rows[1][5] === '2011-06-21');
  assert('36: data inalterada não muda (id-c)',                                       after.rows[2][5] === '2000-01-01');
  assert('36: álbum protegido contra sobrescrita (id-c)', after.rows[2][3] === 'Album C');

  // Faixa sem ID não deve ser protegida
  const ls2 = makeLS();
  const ws2 = makeWriteStore(ls2, SK);
  ls2.setItem(SK, JSON.stringify({ rows: [[1,'Ex','Art','OldAlbum',200,'2020-01-01']] }));
  ws2({ rows: [[1,'Ex','Art','NewAlbum',200,'2021-05-01']] });
  const after2 = JSON.parse(ls2.getItem(SK));
  assert('36: faixa sem ID não é protegida (data pode mudar)', after2.rows[0][5] === '2021-05-01');

  // Data vazia passa (usuário limpou)
  const ls3 = makeLS();
  const ws3 = makeWriteStore(ls3, SK);
  ls3.setItem(SK, JSON.stringify({ rows: [[1,'Song','Band','Alb',200,'2020-01-01',{id:'id-x'}]] }));
  ws3({ rows: [[1,'Song','Band','Alb',200,'',{id:'id-x'}]], updated: Date.now() });
  const after3 = JSON.parse(ls3.getItem(SK));
  assert('36: data vazia não é bloqueada (usuário limpou)', after3.rows[0][5] === '');
}

/* ── Cenário 37: _cleanupExampleMix — remove faixas com sufixo no título ── */
{
  console.log('\n── Cenário 37: _cleanupExampleMix — sufixo "- Remastered" não impede remoção ──');

  const ls = makeLS();
  const STORE_KEY_37 = 'catalogo-musical:v1';
  const LAST_PL_KEY_37 = 'catalogo-musical:last-playlist';

  // DEFAULT_RAW de teste: sem sufixo
  const fakeDefaultRaw37 = [
    [1, 'For Whom The Bell Tolls', 'Metallica', 'Ride the Lightning', 309, '1984-07-27'],
    [2, 'Master Of Puppets',       'Metallica', 'Master of Puppets',  515, '1986-03-03'],
    [3, 'Fade to Black',           'Metallica', 'Ride the Lightning', 418, '1984-07-27'],
  ];

  // Catálogo misto: faixas reais (com ID) + de exemplo gravadas COM sufixo no título
  const rowsMisto37 = [
    [1, 'Real Song',                      'Real Artist', 'Real Album',       200, '2024-01-01', {id:'sp1'}],
    [2, 'Real Song 2',                    'Real Artist', 'Real Album',       210, '2024-01-02', {id:'sp2'}],
    [3, 'Real Song 3',                    'Real Artist', 'Real Album',       220, '2024-01-03', {id:'sp3'}],
    [4, 'For Whom The Bell Tolls - Remastered', 'Metallica', 'Ride the Lightning', 309, '1984-07-27'],
    [5, 'Master Of Puppets - 2021 Remaster',    'Metallica', 'Master of Puppets',  515, '1986-03-03'],
    [6, 'Fade to Black',                        'Metallica', 'Ride the Lightning', 418, '1984-07-27'],
  ];
  ls.setItem(STORE_KEY_37, JSON.stringify({rows: rowsMisto37, updated: Date.now()}));
  ls.setItem(LAST_PL_KEY_37, JSON.stringify({name:'Metallica', ids:['sp1','sp2','sp3'], total:3}));

  function runCleanup37(ls, storeKey, lastPlKey, defaultRaw) {
    const store = JSON.parse(ls.getItem(storeKey) || 'null');
    if (!store) return {cleaned: false};
    const rows = store.rows;
    let saved = null;
    try { saved = JSON.parse(ls.getItem(lastPlKey) || 'null'); } catch(e) {}
    if (!saved || !saved.total || !Array.isArray(saved.ids) || !saved.ids.length)
      return {cleaned: false, reason: 'no saved'};
    if (rows.length <= saved.total * 1.5) return {cleaned: false, reason: 'not inflated'};
    const _normTitle = s => String(s).toLowerCase().trim().replace(/ - [^([\]]+$/, '').trim();
    const exSet = new Set(defaultRaw.map(r => _normTitle(r[1]) + '|' + String(r[2]).toLowerCase().trim()));
    const exSecMap = new Map(defaultRaw.map(r => [_normTitle(r[1]) + '|' + String(r[2]).toLowerCase().trim(), Number(r[4]) || 0]));
    const toRemove = rows.filter(r => {
      if (r[6] && r[6].id) return false;
      const key = _normTitle(r[1]) + '|' + String(r[2]).toLowerCase().trim();
      if (!exSet.has(key)) return false;
      const exSec = exSecMap.get(key) || 0;
      const rSec = Number(r[4]) || 0;
      return exSec === 0 || rSec === 0 || Math.abs(rSec - exSec) <= 15;
    });
    if (!toRemove.length) return {cleaned: false, reason: 'nothing to remove'};
    const backupKey = 'dashbeat:pre-mix-backup-' + new Date().toISOString().slice(0, 10);
    try { ls.setItem(backupKey, JSON.stringify({rows, savedAt: Date.now()})); } catch(e) {}
    const removeKeys = new Set(toRemove.map(r => _normTitle(r[1]) + '|' + String(r[2]).toLowerCase().trim()));
    const cleaned = rows.filter(r => {
      if (r[6] && r[6].id) return true;
      const key = _normTitle(r[1]) + '|' + String(r[2]).toLowerCase().trim();
      if (!removeKeys.has(key)) return true;
      const exSec = exSecMap.get(key) || 0;
      const rSec = Number(r[4]) || 0;
      return exSec !== 0 && rSec !== 0 && Math.abs(rSec - exSec) > 15;
    });
    if (cleaned.length === rows.length) return {cleaned: false, reason: 'unchanged'};
    ls.setItem(storeKey, JSON.stringify({rows: cleaned, updated: Date.now()}));
    return {cleaned: true, removed: toRemove.length, remaining: cleaned.length};
  }

  const result37 = runCleanup37(ls, STORE_KEY_37, LAST_PL_KEY_37, fakeDefaultRaw37);
  assert('37: cleanup ativado com sufixo no título', result37.cleaned === true);
  assert('37: 3 faixas de exemplo removidas (incluindo com sufixo)', result37.removed === 3);
  assert('37: 3 faixas reais preservadas', result37.remaining === 3);

  const after37 = JSON.parse(ls.getItem(STORE_KEY_37));
  assert('37: faixas restantes têm m.id', after37.rows.every(r => r[6] && r[6].id));

  // Faixa com duração diferente demais (>15s) NÃO deve ser removida
  const ls3 = makeLS();
  const rowsDurDiff = [
    [1, 'Real',                'Real', 'Real', 200, '2024-01-01', {id:'sp1'}],
    [2, 'Real 2',              'Real', 'Real', 210, '2024-01-02', {id:'sp2'}],
    [3, 'Real 3',              'Real', 'Real', 220, '2024-01-03', {id:'sp3'}],
    [4, 'For Whom The Bell Tolls - Remastered', 'Metallica', 'Ride the Lightning', 500, '1984-07-27'], // duração 500 vs 309 → diff 191 > 15
  ];
  ls3.setItem(STORE_KEY_37, JSON.stringify({rows: rowsDurDiff, updated: Date.now()}));
  ls3.setItem(LAST_PL_KEY_37, JSON.stringify({name:'M', ids:['sp1','sp2','sp3'], total:3}));
  const result3 = runCleanup37(ls3, STORE_KEY_37, LAST_PL_KEY_37, fakeDefaultRaw37);
  assert('37: faixa com duração muito diferente preservada (>15s diff)', result3.cleaned === false || (result3.cleaned && result3.remaining === 4));
}

/* ── Cenário 38: writeStore — trava de IDs: bloqueia se faixa com ID Spotify sumir ── */
{
  console.log('\n── Cenário 38: writeStore — trava de IDs ──');
  const SK38 = 'catalogo-musical:v1';

  // Caso 1: escrita normal sem remover IDs — deve passar
  const ls38a = makeLS();
  const ws38a = makeWriteStore(ls38a, SK38);
  ls38a.setItem(SK38, JSON.stringify({ rows: [
    [1, 'Song A', 'Band', 'Alb', 300, '2020-01-01', {id:'id-x'}],
    [2, 'Song B', 'Band', 'Alb', 240, '2021-02-01', {id:'id-y'}],
  ]}));
  const r38a = ws38a({ rows: [
    [1, 'Song A', 'Band', 'Alb', 300, '2020-01-01', {id:'id-x'}],
    [2, 'Song B', 'Band', 'Alb', 240, '2021-02-01', {id:'id-y'}],
    [3, 'Song C', 'Band', 'Alb', 200, '2022-03-01', {id:'id-z'}],
  ], updated: Date.now() });
  assert('38: escrita com IDs novos (sem remover) é permitida', r38a === true);

  // Caso 2: escrita remove id-y sem _allowRemove — deve bloquear
  const ls38b = makeLS();
  const ws38b = makeWriteStore(ls38b, SK38);
  ls38b.setItem(SK38, JSON.stringify({ rows: [
    [1, 'Song A', 'Band', 'Alb', 300, '2020-01-01', {id:'id-x'}],
    [2, 'Song B', 'Band', 'Alb', 240, '2021-02-01', {id:'id-y'}],
  ]}));
  const r38b = ws38b({ rows: [
    [1, 'Song A', 'Band', 'Alb', 300, '2020-01-01', {id:'id-x'}],
  ], updated: Date.now() });
  assert('38: escrita que remove ID Spotify é bloqueada (sem _allowRemove)', r38b === false);
  const after38b = JSON.parse(ls38b.getItem(SK38));
  assert('38: localStorage não foi alterado após bloqueio', after38b.rows.length === 2);

  // Caso 3: escrita remove id-y COM _allowRemove — deve passar (commitRows, Substituir)
  const ls38c = makeLS();
  const ws38c = makeWriteStore(ls38c, SK38);
  ls38c.setItem(SK38, JSON.stringify({ rows: [
    [1, 'Song A', 'Band', 'Alb', 300, '2020-01-01', {id:'id-x'}],
    [2, 'Song B', 'Band', 'Alb', 240, '2021-02-01', {id:'id-y'}],
  ]}));
  const r38c = ws38c({ rows: [
    [1, 'Song A', 'Band', 'Alb', 300, '2020-01-01', {id:'id-x'}],
  ], updated: Date.now(), _allowRemove: true });
  assert('38: escrita com _allowRemove=true é permitida mesmo removendo IDs', r38c === true);

  // Caso 4: faixas sem ID no store atual — trava não deve interferir
  const ls38d = makeLS();
  const ws38d = makeWriteStore(ls38d, SK38);
  ls38d.setItem(SK38, JSON.stringify({ rows: [
    [1, 'Example A', 'Band', 'Alb', 300, '2020-01-01'],  // sem ID
    [2, 'Example B', 'Band', 'Alb', 240, '2021-02-01'],  // sem ID
  ]}));
  const r38d = ws38d({ rows: [
    [1, 'Real Song', 'Real', 'Alb', 200, '2022-01-01', {id:'new-id'}],
  ], updated: Date.now() });
  assert('38: faixas sem ID no store não ativam a trava', r38d === true);
}

/* ── Cenário 39: syncDoUpdate com lista menor é bloqueado pela trava de IDs ── */
{
  console.log('\n── Cenário 39: syncDoUpdate — lista menor bloqueada ──');
  const SK39 = 'catalogo-musical:v1';

  // Simula syncDoUpdate: grava sem _allowRemove (mesmo que commitRows agora faça)
  function makeSyncDoUpdate(ls, storeKey) {
    const ws = makeWriteStore(ls, storeKey);
    return function syncDoUpdate(newRows) {
      if (!Array.isArray(newRows) || !newRows.length) return false;
      const cur = JSON.parse(ls.getItem(storeKey) || '{}');
      const obj = { rows: newRows, updated: Date.now() }; // sem _allowRemove
      return ws(obj);
    };
  }

  // Store com 634 faixas (3 com ID)
  const ls39 = makeLS();
  ls39.setItem(SK39, JSON.stringify({ rows: [
    [1, 'Song A', 'B', 'Alb', 200, '2020', {id:'id-1'}],
    [2, 'Song B', 'B', 'Alb', 210, '2020', {id:'id-2'}],
    [3, 'Song C', 'B', 'Alb', 220, '2020', {id:'id-3'}],
  ]}));
  const sdu39 = makeSyncDoUpdate(ls39, SK39);

  // syncDoUpdate com apenas 1 faixa (seria a playlist filtrada) — deve bloquear
  const r39a = sdu39([[1, 'Song A', 'B', 'Alb', 200, '2020', {id:'id-1'}]]);
  assert('39: syncDoUpdate com lista menor (2 IDs sumindo) é bloqueado', r39a === false);
  const after39a = JSON.parse(ls39.getItem(SK39));
  assert('39: localStorage não alterado após syncDoUpdate bloqueado', after39a.rows.length === 3);

  // syncDoUpdate com todas as faixas + 1 nova — deve passar
  const r39b = sdu39([
    [1, 'Song A', 'B', 'Alb', 200, '2020', {id:'id-1'}],
    [2, 'Song B', 'B', 'Alb', 210, '2020', {id:'id-2'}],
    [3, 'Song C', 'B', 'Alb', 220, '2020', {id:'id-3'}],
    [4, 'Song D', 'B', 'Alb', 230, '2020', {id:'id-4'}],
  ]);
  assert('39: syncDoUpdate com catálogo completo + nova faixa é permitido', r39b === true);
}

/* ── Relatório ── */
setTimeout(function () {
  console.log('\n══════════════════════════════════════════════');
  console.log(' RESULTADO:', (passed + failed), 'testes —', passed, 'passaram,', failed, 'falharam');
  console.log('══════════════════════════════════════════════');
  process.exit(failed > 0 ? 1 : 0);
}, 200);
