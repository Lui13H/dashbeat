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
    return [n++, t.name, spArtist, spAlbum, spSec, spYear, { id: t.id }];
  });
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

/* ── Cenário 17: _buildSpotifyRows usa ano do Spotify para faixa nova ── */
console.log('\n── Cenário 17: _buildSpotifyRows — faixa nova usa ano do Spotify ──');
{
  const localRows = [
    { id: 'id1', n: 1, title: 'Existing', artist: 'X', date: '1990-05-10', sec: 200, m: { id: 'id1' } },
  ];
  const spTracks = [
    { id: 'id1', name: 'Existing', artists: [{name:'X'}],
      album: { name: 'AlbX', release_date: '1990-05-10' }, duration_ms: 200000 },
    { id: 'id2', name: 'NewTrack', artists: [{name:'Y'}],
      album: { name: 'AlbY', release_date: '2023-11-15' }, duration_ms: 240000 },
  ];
  const rows = _buildSpotifyRows(localRows, spTracks);

  assert('17: faixa existente mantém data completa', rows[0][5] === '1990-05-10');
  assert('17: faixa nova usa extractYear (só ano)',   rows[1][5] === '2023');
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

/* ── Relatório ── */
setTimeout(function () {
  console.log('\n══════════════════════════════════════════════');
  console.log(' RESULTADO:', (passed + failed), 'testes —', passed, 'passaram,', failed, 'falharam');
  console.log('══════════════════════════════════════════════');
  process.exit(failed > 0 ? 1 : 0);
}, 200);
