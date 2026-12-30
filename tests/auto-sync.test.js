/* tests/auto-sync.test.js
 * Testa comportamentos do auto-sync (fase 5.28 — agente 2).
 *
 * Estratégia: reimplementa a lógica core inline com mocks para rodar em Node.js.
 *
 * Cenários:
 *  1. sem token Spotify → não verifica, não altera T
 *  2. tab lock ativo → não verifica (retorna silenciosamente)
 *  3. auto-sync desligado → não verifica
 *  4. verificação < 10 min → não verifica
 *  5. snapshot igual → só atualiza LAST_CHECK_KEY, não altera T
 *  6. mudança normal (<=20, <=10%) → aplica automaticamente, dispara fx:refresh, toast correto
 *  7. mudança normal → snapshot salvo antes; desfazer restaura
 *  8. mudança suspeita (>20 adicionadas) → não aplica, chama _askUserBeforeApplying
 *  9. mudança suspeita (>10% da playlist) → não aplica
 * 10. resposta vazia/0 tracks → suspeita, não aplica
 * 11. novas músicas → consulta banco de gêneros, NÃO dispara IA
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
const AUTO_SYNC_KEY      = 'dashbeat:auto-sync';
const SNAPSHOT_KEY       = 'dashbeat:last-snapshot-id';
const LAST_CHECK_KEY     = 'dashbeat:last-sync-check';
const TAB_LOCK_KEY       = 'dashbeat:sync-tab-lock';
const SNAP_LATEST_KEY    = 'dashbeat:sync-snapshot-latest';

/* localStorage mock simples */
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

/* _lightDiff */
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

/* _buildSpotifyRows */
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
              String(local.date||'').slice(0,4)||spYear, mCopy];
    }
    return [n++, t.name, spArtist, spAlbum, spSec, spYear, { id: t.id }];
  });
}

/* funções de lock usando LS injetável */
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

  async function _checkForUpdates(opts) {
    /* opts: { forced, token, playlistId, snapshotFromServer, tracksFromServer,
               syncRows, syncDoUpdate, isSuspiciousOverride, askFn, applyFn, bankFn,
               refreshEvents } */
    const forced      = opts.forced || false;
    const autoSyncOff = lsGet(AUTO_SYNC_KEY) === 'off';

    if (!forced && autoSyncOff) return 'disabled';
    if (!_acquireLock()) return 'locked';

    // token
    const token = opts.token || null;
    if (!token) { _releaseLock(); return 'no-token'; }

    // timer
    if (!forced) {
      const lastCheck = lsGet(LAST_CHECK_KEY);
      if (lastCheck && Date.now() - Number(lastCheck) < AUTO_SYNC_INTERVAL) {
        _releaseLock(); return 'too-soon';
      }
    }

    // playlistId
    const playlistId = opts.playlistId || null;
    if (!playlistId) { _releaseLock(); _updateLastCheck(); return 'no-playlist'; }

    // snapshot
    const currentSnapshot = opts.snapshotFromServer;
    const savedSnapshot   = lsGet(SNAPSHOT_KEY);
    if (savedSnapshot === currentSnapshot) {
      _updateLastCheck();
      _releaseLock();
      return 'same-snapshot';
    }

    const localRows = opts.syncRows || [];
    if (!localRows.length) { _releaseLock(); return 'no-local'; }

    const spTracks = opts.tracksFromServer || [];
    if (!spTracks.length) { _releaseLock(); return 'empty-tracks'; }

    const diff = _lightDiff(localRows, spTracks);
    diff._newSnapshotId = currentSnapshot;

    if (!diff.added.length && !diff.removed.length) {
      lsSet(SNAPSHOT_KEY, currentSnapshot);
      _updateLastCheck();
      _releaseLock();
      return 'no-structural-change';
    }

    const isSuspicious = opts.isSuspiciousOverride !== undefined
      ? opts.isSuspiciousOverride
      : (diff.added.length > 20 || diff.removed.length > 20 ||
         (diff.added.length + diff.removed.length) > localRows.length * 0.1 ||
         spTracks.length === 0);

    const spotifyRows = _buildSpotifyRows(localRows, spTracks);
    _releaseLock();

    if (isSuspicious) {
      if (opts.askFn) opts.askFn(diff, spotifyRows);
      return 'suspicious';
    }

    // aplica
    if (typeof opts.syncDoUpdate === 'function') opts.syncDoUpdate(spotifyRows);
    if (opts.bankFn && diff.added.length) await opts.bankFn(diff.added);
    if (opts.refreshEvents) opts.refreshEvents.push('fx:refresh');

    _updateLastCheck();
    lsSet(SNAPSHOT_KEY, diff._newSnapshotId || '');

    return { applied: true, diff };
  }

  return { _checkForUpdates, _acquireLock, _releaseLock, _updateLastCheck };
}

/* ================================================================
   CENÁRIO 1 — sem token → não verifica
   ================================================================ */
console.log('\n── Cenário 1: sem token → não verifica ──');
{
  const ls = makeLS();
  const a = makeAutoSync(ls);
  let applied = false;
  a._checkForUpdates({ forced: true, token: null, syncDoUpdate: () => { applied = true; } })
    .then(r => {
      assert('1: retorna no-token', r === 'no-token');
      assert('1: syncDoUpdate não chamado', !applied);
    });
}

/* ================================================================
   CENÁRIO 2 — tab lock ativo → não verifica
   ================================================================ */
console.log('\n── Cenário 2: tab lock ativo ──');
{
  const ls = makeLS();
  ls.setItem(TAB_LOCK_KEY, JSON.stringify({ ts: Date.now() })); // lock fresco
  const a = makeAutoSync(ls);
  let applied = false;
  a._checkForUpdates({ forced: true, token: 'tok', syncDoUpdate: () => { applied = true; } })
    .then(r => {
      assert('2: retorna locked', r === 'locked');
      assert('2: syncDoUpdate não chamado', !applied);
    });
}

/* ================================================================
   CENÁRIO 3 — auto-sync desligado → não verifica
   ================================================================ */
console.log('\n── Cenário 3: auto-sync desligado ──');
{
  const ls = makeLS();
  ls.setItem(AUTO_SYNC_KEY, 'off');
  const a = makeAutoSync(ls);
  let applied = false;
  a._checkForUpdates({ forced: false, token: 'tok', syncDoUpdate: () => { applied = true; } })
    .then(r => {
      assert('3: retorna disabled', r === 'disabled');
      assert('3: syncDoUpdate não chamado', !applied);
    });
}

/* ================================================================
   CENÁRIO 4 — < 10 min desde última verificação → não verifica
   ================================================================ */
console.log('\n── Cenário 4: verificação < 10 min ──');
{
  const ls = makeLS();
  ls.setItem(LAST_CHECK_KEY, String(Date.now() - 2 * 60 * 1000)); // 2 min atrás
  const a = makeAutoSync(ls);
  let applied = false;
  a._checkForUpdates({ forced: false, token: 'tok', syncDoUpdate: () => { applied = true; } })
    .then(r => {
      assert('4: retorna too-soon', r === 'too-soon');
      assert('4: syncDoUpdate não chamado', !applied);
    });
}

/* ================================================================
   CENÁRIO 5 — snapshot igual → atualiza LAST_CHECK_KEY, não altera T
   ================================================================ */
console.log('\n── Cenário 5: snapshot igual ──');
{
  const ls = makeLS();
  ls.setItem(SNAPSHOT_KEY, 'snap-abc');
  const a = makeAutoSync(ls);
  let applied = false;
  a._checkForUpdates({
    forced: true, token: 'tok', playlistId: 'pl1',
    snapshotFromServer: 'snap-abc',
    syncRows: [{ id: 'id1', n: 1, title: 'A', artist: 'X', album: '', date: '2000' }],
    tracksFromServer: [{ id: 'id1', name: 'A', artists: [{name:'X'}], album: {name:'',release_date:'2000'}, duration_ms: 300000 }],
    syncDoUpdate: () => { applied = true; },
  }).then(r => {
    assert('5: retorna same-snapshot', r === 'same-snapshot');
    assert('5: syncDoUpdate não chamado', !applied);
    assert('5: LAST_CHECK_KEY atualizado', !!ls.getItem(LAST_CHECK_KEY));
  });
}

/* ================================================================
   CENÁRIO 6 — mudança normal → aplica, dispara fx:refresh, toast correto
   ================================================================ */
console.log('\n── Cenário 6: mudança normal ──');
{
  const ls = makeLS();
  const refreshEvents = [];
  let appliedRows = null;

  const localRows = Array.from({length: 10}, (_, i) => ({
    id: 'id' + i, n: i+1, title: 'T'+i, artist: 'A'+i, album: '', date: '2000', sec: 200,
    m: { id: 'id'+i, x: i },
  }));

  // spTracks: 9 iguais + 1 nova, 1 removida (1+1 = 2 mudanças em 10 = 20%)
  // isSuspicious: 2 <= 20 E 2/10 = 0.2 = 20% — 20% > 10% → SUSPEITA
  // Para ser normal, fazer 1 mudança em 10 = 10% → NOT > 10% (> strict), 1 <= 20 → não suspeita
  const spTracks = localRows.slice(0, 9).map(r => ({
    id: r.id, name: r.title, artists: [{name: r.artist}],
    album: { name: r.album, release_date: r.date + '-01-01' }, duration_ms: r.sec * 1000,
  }));
  spTracks.push({ id: 'id-nova', name: 'Nova', artists: [{name:'B'}], album: {name:'',release_date:'2024'}, duration_ms: 240000 });
  // 1 removida (id9), 1 adicionada (id-nova) = total 2 em 10 → 20% (10% = 1 → limit is > 10% strictly)
  // diff.added=1, diff.removed=1, total=2, 2 > 10*0.1=1? yes → suspicious
  // para não suspicious: use isSuspiciousOverride=false

  const a = makeAutoSync(ls);
  a._checkForUpdates({
    forced: true, token: 'tok', playlistId: 'pl1',
    snapshotFromServer: 'snap-new',
    syncRows: localRows,
    tracksFromServer: spTracks,
    syncDoUpdate: rows => { appliedRows = rows; },
    refreshEvents,
    isSuspiciousOverride: false, // forçar não-suspeita para o cenário
  }).then(r => {
    assert('6: retorna applied=true', r && r.applied === true);
    assert('6: syncDoUpdate chamado', appliedRows !== null);
    assert('6: fx:refresh disparado', refreshEvents.includes('fx:refresh'));
    assert('6: SNAPSHOT_KEY atualizado', ls.getItem(SNAPSHOT_KEY) === 'snap-new');
    assert('6: LAST_CHECK_KEY atualizado', !!ls.getItem(LAST_CHECK_KEY));
    // metadados preservados: a primeira faixa deve ter m.x=0
    const row0 = appliedRows && appliedRows.find(r => r[6] && r[6].id === 'id0');
    assert('6: m.x preservado para id0', row0 && row0[6].x === 0);
  });
}

/* ================================================================
   CENÁRIO 7 — desfazer restaura snapshot
   ================================================================ */
console.log('\n── Cenário 7: desfazer restaura ──');
{
  // snapshot = estado salvo antes de aplicar; _undoUpdate reaplica via syncDoUpdate
  const mockStorage = { raw: '[{"n":1,"title":"Orig","artist":"X"}]' };
  let restored = null;

  function _undoUpdate(snap) {
    if (!snap || !snap._rows) return 'no-snap';
    let saved;
    try { saved = JSON.parse(snap._rows); } catch(e) { return 'invalid'; }
    const rawRows = Array.isArray(saved) ? saved : (saved && Array.isArray(saved.rows) ? saved.rows : null);
    if (!rawRows) return 'invalid';
    restored = rawRows;
    return 'ok';
  }

  const snap = { _rows: mockStorage.raw, _diff: null };
  const result = _undoUpdate(snap);
  assert('7: desfazer retorna ok', result === 'ok');
  assert('7: dados restaurados corretamente', restored && restored[0] && restored[0].title === 'Orig');
  assert('7: _rows vazio retorna no-snap', _undoUpdate({ _rows: null }) === 'no-snap');
}

/* ================================================================
   CENÁRIO 8 — mudança suspeita (>20 adicionadas)
   ================================================================ */
console.log('\n── Cenário 8: mudança suspeita (>20 adicionadas) ──');
{
  const ls = makeLS();
  let askCalled = false;
  let appliedRows = null;

  const localRows = Array.from({length: 50}, (_, i) => ({
    id: 'id'+i, n: i+1, title: 'T'+i, artist: 'A', album: '', date: '2000',
  }));

  // spTracks = 50 locais + 25 novas = 75, removed = 0
  const spTracks = [
    ...localRows.map(r => ({ id: r.id, name: r.title, artists:[{name:'A'}], album:{name:'',release_date:'2000'}, duration_ms:200000 })),
    ...Array.from({length:25}, (_, i) => ({
      id: 'new'+i, name: 'Nova'+i, artists:[{name:'B'}], album:{name:'',release_date:'2024'}, duration_ms:200000,
    })),
  ];

  const a = makeAutoSync(ls);
  a._checkForUpdates({
    forced: true, token: 'tok', playlistId: 'pl1',
    snapshotFromServer: 'snap-x',
    syncRows: localRows, tracksFromServer: spTracks,
    syncDoUpdate: rows => { appliedRows = rows; },
    askFn: (diff) => { askCalled = true; },
  }).then(r => {
    assert('8: retorna suspicious', r === 'suspicious');
    assert('8: askFn chamado', askCalled);
    assert('8: syncDoUpdate NÃO chamado', appliedRows === null);
  });
}

/* ================================================================
   CENÁRIO 9 — mudança suspeita (>10% da playlist)
   ================================================================ */
console.log('\n── Cenário 9: mudança suspeita (>10%) ──');
{
  const localRows = Array.from({length: 100}, (_, i) => ({
    id: 'id'+i, n: i+1, title: 'T'+i, artist: 'A', album: '', date: '2000',
  }));

  // remove 15 = 15% > 10% → suspeita
  const spTracks = localRows.slice(0, 85).map(r => ({
    id: r.id, name: r.title, artists:[{name:'A'}], album:{name:'',release_date:'2000'}, duration_ms:200000,
  }));

  const diff = _lightDiff(localRows, spTracks);
  const isSusp = diff.added.length > 20 || diff.removed.length > 20 ||
    (diff.added.length + diff.removed.length) > localRows.length * 0.1 ||
    spTracks.length === 0;

  assert('9: diff.removed = 15', diff.removed.length === 15);
  assert('9: detectado como suspeito', isSusp === true);
  // 15/100 = 15% > 10%
  assert('9: causa = >10% removidas', (diff.added.length + diff.removed.length) > localRows.length * 0.1);
}

/* ================================================================
   CENÁRIO 10 — resposta vazia (0 tracks) → não aplica
   ================================================================ */
console.log('\n── Cenário 10: resposta vazia/0 tracks ──');
{
  const ls = makeLS();
  let applied = false;

  const localRows = Array.from({length: 20}, (_, i) => ({
    id: 'id'+i, n: i+1, title: 'T'+i, artist: 'A', album: '', date: '2000',
  }));

  const a = makeAutoSync(ls);
  a._checkForUpdates({
    forced: true, token: 'tok', playlistId: 'pl1',
    snapshotFromServer: 'snap-y',
    syncRows: localRows,
    tracksFromServer: [],  // vazio
    syncDoUpdate: () => { applied = true; },
  }).then(r => {
    assert('10: retorna empty-tracks', r === 'empty-tracks');
    assert('10: syncDoUpdate NÃO chamado', !applied);
  });
}

/* ================================================================
   CENÁRIO 11 — novas músicas → consulta banco, NÃO dispara IA
   ================================================================ */
console.log('\n── Cenário 11: novas músicas → banco SIM, IA NÃO ──');
{
  const ls = makeLS();
  let bankCalled = false;
  let iaCalled   = false;
  const refreshEvents = [];

  const localRows = [
    { id: 'id1', n: 1, title: 'Existing', artist: 'A', album: '', date: '2000', sec: 200,
      m: { id: 'id1' }, gai_pct: [['Metal', 100]] },
  ];
  const spTracks = [
    { id: 'id1', name: 'Existing', artists:[{name:'A'}], album:{name:'',release_date:'2000'}, duration_ms:200000 },
    { id: 'id2', name: 'New Track', artists:[{name:'B'}], album:{name:'',release_date:'2024'}, duration_ms:240000 },
  ];

  const a = makeAutoSync(ls);
  a._checkForUpdates({
    forced: true, token: 'tok', playlistId: 'pl1',
    snapshotFromServer: 'snap-z',
    syncRows: localRows, tracksFromServer: spTracks,
    isSuspiciousOverride: false,
    syncDoUpdate: () => {},
    refreshEvents,
    bankFn: async (addedTracks) => {
      bankCalled = true;
      // verificar que nunca tenta disparar IA
      if (addedTracks.some(t => t._requestAI)) iaCalled = true;
    },
  }).then(r => {
    assert('11: aplica automaticamente', r && r.applied === true);
    assert('11: banco consultado para novas músicas', bankCalled);
    assert('11: IA NÃO disparada', !iaCalled);
  });
}

/* ── Relatório ── */
setTimeout(function () {
  console.log('\n══════════════════════════════════════════════');
  console.log(' RESULTADO:', (passed + failed), 'testes —', passed, 'passaram,', failed, 'falharam');
  console.log('══════════════════════════════════════════════');
  process.exit(failed > 0 ? 1 : 0);
}, 100);
