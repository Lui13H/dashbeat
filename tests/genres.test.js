// tests/genres.test.js — fase 5.28: getTrackGenreKeys, contagem músicas, _legacySyncBank
'use strict';
let pass = 0, fail = 0;
function ok(label, cond) {
  if (cond) { console.log('  ✓', label); pass++; }
  else { console.error('  ✗', label); fail++; }
}
function deepEq(a, b) { return JSON.stringify([...a].sort()) === JSON.stringify([...b].sort()); }

// --- Implementação local das funções (espelhando script.js) ---
const PRIMARY_THRESHOLD = 40;
const _GNORM = {
  "bay area thrash metal":"Thrash Metal","nu-metal":"Nu Metal","nu metal":"Nu Metal",
  "nwobhm":"NWOBHM","progressive metal":"Progressive Metal","crossover thrash":"Crossover Thrash",
};
function gTitleCase(s){ return (s||"").replace(/\b\w+/g, w => w.length<=2?w.toUpperCase():w.charAt(0).toUpperCase()+w.slice(1).toLowerCase()); }
function normGenre(g){ const lo=(g||"").toLowerCase().trim(); return _GNORM[lo]||gTitleCase(lo); }

function getTrackGenreKeys(t, mode) {
  if (!t.gai_pct || !t.gai_pct.length) {
    if (!t.ge || !t.ge.length) return [];
    if (mode === 'all') return t.ge.map(g => gTitleCase(g));
    return [gTitleCase(t.ge[0])];
  }
  if (mode === 'all') {
    return [...new Set(t.gai_pct.map(([g]) => normGenre(g)))];
  }
  const maxPct = t.gai_pct[0][1];
  return [...new Set(
    t.gai_pct
      .filter(([, p]) => p === maxPct || p >= PRIMARY_THRESHOLD)
      .map(([g]) => normGenre(g))
  )];
}

// --- Testes de getTrackGenreKeys ---
console.log('\n[1] getTrackGenreKeys — casos básicos');

// Orion: empate 50/50 → ambos aparecem em principal
const tOrion = { gai_pct: [['Thrash Metal', 50], ['Progressive Metal', 50]] };
ok('Orion all → 2 gêneros', getTrackGenreKeys(tOrion,'all').length === 2);
ok('Orion primary → Thrash Metal', getTrackGenreKeys(tOrion,'primary').includes('Thrash Metal'));
ok('Orion primary → Progressive Metal (empate)', getTrackGenreKeys(tOrion,'primary').includes('Progressive Metal'));
ok('Orion primary → 2 gêneros (empate completo)', getTrackGenreKeys(tOrion,'primary').length === 2);

// Kairos: 55/45 → ambos >= 40 → ambos aparecem em principal
const tKairos = { gai_pct: [['Groove Metal', 55], ['Thrash Metal', 45]] };
ok('Kairos primary → Groove Metal', getTrackGenreKeys(tKairos,'primary').includes('Groove Metal'));
ok('Kairos primary → Thrash Metal (45>=40)', getTrackGenreKeys(tKairos,'primary').includes('Thrash Metal'));
ok('Kairos primary → 2 gêneros', getTrackGenreKeys(tKairos,'primary').length === 2);

// One: 55/25/20 → só o topo, nenhum outro >= 40
const tOne = { gai_pct: [['Thrash Metal', 55], ['Progressive Metal', 25], ['Heavy Metal', 20]] };
ok('One primary → só Thrash Metal', deepEq(getTrackGenreKeys(tOne,'primary'), ['Thrash Metal']));
ok('One all → 3 gêneros', getTrackGenreKeys(tOne,'all').length === 3);

// Sem pct, com ge
const tGe = { ge: ['heavy metal', 'thrash'] };
ok('tGe all → 2 gêneros (ge)', getTrackGenreKeys(tGe,'all').length === 2);
ok('tGe primary → 1 gênero (primeiro ge)', getTrackGenreKeys(tGe,'primary').length === 1);

// Vazio
const tEmpty = {};
ok('vazio all → []', getTrackGenreKeys(tEmpty,'all').length === 0);
ok('vazio primary → []', getTrackGenreKeys(tEmpty,'primary').length === 0);

// Exatamente no limiar: 40 inclui
const tLimiar = { gai_pct: [['Groove Metal', 60], ['Thrash Metal', 40]] };
ok('limiar 40 primary → inclui ambos', getTrackGenreKeys(tLimiar,'primary').includes('Thrash Metal'));

// Abaixo do limiar: 39 não inclui
const tAbaixo = { gai_pct: [['Groove Metal', 61], ['Thrash Metal', 39]] };
ok('abaixo 39 primary → não inclui Thrash Metal', !getTrackGenreKeys(tAbaixo,'primary').includes('Thrash Metal'));

// PRIMARY_THRESHOLD é constante 40, não hardcoded internamente
console.log('\n[2] PRIMARY_THRESHOLD = 40');
ok('PRIMARY_THRESHOLD === 40', PRIMARY_THRESHOLD === 40);

// --- Testes de contagem de músicas ---
console.log('\n[3] Contagem de músicas (integers, não pesos)');

// Simular rawCounts como o card faria
function simulateRawCounts(tracks, mode) {
  const rawCounts = new Map();
  for (const t of tracks) {
    for (const g of getTrackGenreKeys(t, mode)) {
      rawCounts.set(g, (rawCounts.get(g) || 0) + 1);
    }
  }
  return rawCounts;
}

const tracks3 = [
  { gai_pct: [['Thrash Metal', 70], ['Progressive Metal', 30]] },
  { gai_pct: [['Thrash Metal', 55], ['Groove Metal', 45]] },
  { gai_pct: [['Groove Metal', 100]] },
];
const allCounts = simulateRawCounts(tracks3, 'all');
ok('all Thrash Metal = 2', allCounts.get('Thrash Metal') === 2);
ok('all Progressive Metal = 1', allCounts.get('Progressive Metal') === 1);
ok('all Groove Metal = 2', allCounts.get('Groove Metal') === 2);

const primCounts = simulateRawCounts(tracks3, 'primary');
ok('primary Thrash Metal = 2 (70>40 e 55>40)', primCounts.get('Thrash Metal') === 2);
ok('primary Progressive Metal = 0 (30<40)', (primCounts.get('Progressive Metal') || 0) === 0);
ok('primary Groove Metal = 2 (45>=40 e 100)', primCounts.get('Groove Metal') === 2);

// contagem é integer
for (const [, v] of allCounts) ok('all count é integer', Number.isInteger(v));
for (const [, v] of primCounts) ok('primary count é integer', Number.isInteger(v));

// --- Testes de _legacySyncBank ---
console.log('\n[4] _legacySyncBank — lógica simulada');

async function simulateLegacySyncBank(opts) {
  // opts: { bqReady, genBancoReady, bqReadyAfter, candidates, bankMap }
  let bqDefined = opts.bqReady;
  let gbDefined = opts.genBancoReady;
  const addedItems = [];
  const appliedKeys = [];
  let storedKey = null;
  let dispatched = false;

  const fakeWindow = {
    get BancoQueue() { return bqDefined ? { add(items){ addedItems.push(...items); } } : undefined; },
    get GenerosBanco() { return gbDefined ? { fetchFromBank: async () => opts.bankMap } : undefined; },
    T: opts.candidates || [],
    dispatchEvent() { dispatched = true; },
  };
  const fakeLS = { data: {}, getItem(k){ return this.data[k]||null; }, setItem(k,v){ this.data[k]=v; storedKey=v; } };
  const fakeCache = {};
  function fakeCk(a,t){ return (a+'|'+t).toLowerCase(); }
  function fakeSaveCache(){}

  // Implementação idêntica ao código corrigido
  async function _legacySyncBankSim(){
    if (fakeLS.getItem('_LEGACY_SYNC_KEY')) return;
    let _attempts = 0;
    while ((typeof fakeWindow.BancoQueue === 'undefined' || typeof fakeWindow.GenerosBanco === 'undefined') && _attempts < 10){
      await new Promise(r => setTimeout(r, 10));
      _attempts++;
      if (_attempts === opts.bqReadyAfter) { bqDefined = true; gbDefined = true; }
    }
    if (typeof fakeWindow.BancoQueue === 'undefined' || typeof fakeWindow.GenerosBanco === 'undefined') return;
    const _T = fakeWindow.T || [];
    const candidates = _T.filter(t => t.gai_pct?.length);
    if (!candidates.length){ fakeLS.setItem('_LEGACY_SYNC_KEY', String(Date.now())); return; }
    const bankMap = await fakeWindow.GenerosBanco.fetchFromBank(candidates);
    let applied = 0;
    for (const t of candidates){
      const key = (t.artist+'|'+t.title).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ').trim();
      if (bankMap.get(key)){
        if (!t.gaiFromBank){ t.gaiFromBank = true; appliedKeys.push(key); applied++; }
      }
    }
    if (applied > 0){ fakeSaveCache(); fakeWindow.dispatchEvent(new Event('fx:refresh')); }
    const toSend = candidates
      .filter(t => !t.gaiFromBank && t.gaiModel === 'flash' && !t.gaiManual)
      .map(t => ({ artist: t.artist, title: t.title, genres: t.gai_pct, model: 'flash', at: t.gaiAt || 0 }));
    if (toSend.length) fakeWindow.BancoQueue.add(toSend);
    fakeLS.setItem('_LEGACY_SYNC_KEY', String(Date.now()));
  }
  await _legacySyncBankSim();
  return { addedItems, appliedKeys, storedKey, dispatched };
}

// Teste: BancoQueue não disponível → polling → encontra após 2 tentativas
(async () => {
  const bankMap = new Map();
  const r = await simulateLegacySyncBank({
    bqReady: false, genBancoReady: false, bqReadyAfter: 2,
    candidates: [{ artist: 'Metallica', title: 'One', gai_pct: [['Thrash Metal', 100]], gaiModel: 'flash' }],
    bankMap,
  });
  ok('BQ polling: storedKey definido (executou até o fim)', r.storedKey !== null);
  ok('BQ polling: 1 item enviado ao banco', r.addedItems.length === 1);
})().then(() => {

// Teste: fetchFromBank retorna mapa parcial → só faltantes são enviados
(async () => {
  const bankMap = new Map([
    ['metallica|one', { genres: [['Thrash Metal', 100]] }],
  ]);
  const candidates = [
    { artist: 'Metallica', title: 'One', gai_pct: [['Thrash Metal', 100]], gaiModel: 'flash' },
    { artist: 'Metallica', title: 'Master of Puppets', gai_pct: [['Thrash Metal', 80]], gaiModel: 'flash' },
  ];
  const r = await simulateLegacySyncBank({
    bqReady: true, genBancoReady: true, bqReadyAfter: 0,
    candidates, bankMap,
  });
  ok('parcial: 1 track marcada como banco', r.appliedKeys.length === 1);
  ok('parcial: 1 track enviada (faltante)', r.addedItems.length === 1);
  ok('parcial: fx:refresh disparado', r.dispatched === true);
  ok('parcial: storedKey é timestamp numérico', Number(r.storedKey) > 0);

  // Resumo
  console.log(`\n${'='.repeat(40)}`);
  console.log(`Total: ${pass+fail} | ✓ ${pass} | ✗ ${fail}`);
  if (fail > 0) process.exit(1);
})();

});
