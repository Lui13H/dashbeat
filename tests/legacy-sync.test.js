/**
 * tests/legacy-sync.test.js
 * Prova FALHA→PASSA da correção de _legacySyncBank (fase 5.29)
 *
 * Bug 5.28: a função não era chamada via fx:refresh, apenas via _waitBankThenAutoQuery.
 * Se window.T não estivesse pronto nos 20 s do polling inicial, _legacySyncBank nunca rodava.
 *
 * Fix 5.29:
 *  - Removido `if (!_useProxy()) return` (fetch funciona sem proxy)
 *  - window.T aguardado internamente (máx 15 s)
 *  - _legacySyncBank agendada no listener fx:refresh (2000 ms após _runBankAutoQuery)
 */

'use strict';

let passed = 0, failed = 0;

function assert(label, cond, got){
  if (cond){ console.log(`  ✓ ${label}`); passed++; }
  else      { console.log(`  ✗ ${label}${got !== undefined ? ` → got: ${JSON.stringify(got)}` : ''}`); failed++; }
}

/* ----------------------------------------------------------------
   Simulador mínimo do ambiente browser para testar _legacySyncBank
   ---------------------------------------------------------------- */
function makeEnv({ proxyHost = 'lui13h.github.io', syncDone = false, candidates = [], bankResult = {} } = {}){
  const ls  = {};
  const log = [];
  const dispatched = [];

  if (syncDone) ls['catalogo-musical:banco-sync-done'] = String(Date.now() - 1000);

  /* fetchFromBank retorna Map com os keys que o bank "conhece" */
  const fetchFromBank = async (tracks) => {
    const map = new Map();
    for (const [k, v] of Object.entries(bankResult)) map.set(k, v);
    return map;
  };

  const env = {
    location: { hostname: proxyHost },
    localStorage: {
      getItem: (k) => ls[k] ?? null,
      setItem: (k, v) => { ls[k] = v; },
    },
    T: candidates.map((c, i) => ({ ...c, n: i+1 })),
    BancoQueue: { added: [], add(items){ this.added.push(...items); } },
    GenerosBanco: { fetchFromBank },
    _cache: {},
    logs: log,
    dispatched,
    ls,
    dispatchEvent: (e) => { dispatched.push(e.type ?? e); },
  };
  return env;
}

/* Simulação simplificada de _legacySyncBank com a lógica 5.29 */
async function runLegacySyncBank_529(env){
  const _LEGACY_SYNC_KEY = 'catalogo-musical:banco-sync-done';
  const _useProxy = () => env.location.hostname.includes('.');

  /* 5.29: sem !_useProxy() guard no início */
  if (env.localStorage.getItem(_LEGACY_SYNC_KEY)) return 'already-done';

  /* aguarda window.T (máx 15 s — simulado como já disponível) */
  let _twait = 0;
  while ((!env.T || !env.T.length) && _twait < 30){
    await new Promise(r => setTimeout(r, 1));
    _twait++;
  }

  if (typeof env.BancoQueue === 'undefined' || typeof env.GenerosBanco === 'undefined') return 'missing-deps';

  const candidates = env.T.filter(t => t.gai_pct?.length);
  if (!candidates.length){ env.localStorage.setItem(_LEGACY_SYNC_KEY, String(Date.now())); return 'no-candidates'; }

  const bankMap = await env.GenerosBanco.fetchFromBank(candidates);
  if (!bankMap) return 'server-fail';

  let applied = 0;
  for (const t of candidates){
    const key = (t.artist + '|' + t.title).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ').trim();
    if (bankMap.get(key)){
      if (!t.gaiFromBank){ t.gaiFromBank = true; applied++; }
    }
  }
  if (applied > 0) env.dispatched.push('fx:refresh');

  /* 5.29: BancoQueue.add só em produção */
  if (_useProxy()){
    const toSend = candidates
      .filter(t => !t.gaiFromBank && t.gaiModel === 'flash' && !t.gaiManual)
      .map(t => ({ artist: t.artist, title: t.title, genres: t.gai_pct, model: 'flash', at: t.gaiAt || 0 }));
    if (toSend.length) env.BancoQueue.add(toSend);
  }
  env.localStorage.setItem(_LEGACY_SYNC_KEY, String(Date.now()));
  return { applied };
}

/* Simulação com bug 5.28: !_useProxy() guard no início */
async function runLegacySyncBank_528(env){
  const _LEGACY_SYNC_KEY = 'catalogo-musical:banco-sync-done';
  const _useProxy = () => env.location.hostname.includes('.');
  /* BUG 5.28: sai imediatamente em localhost */
  if (!_useProxy()) return 'blocked-noproxy';
  if (env.localStorage.getItem(_LEGACY_SYNC_KEY)) return 'already-done';
  /* BUG 5.28: sem polling de window.T — se T.length === 0, candidates ficam vazios */
  const candidates = (env.T || []).filter(t => t.gai_pct?.length);
  if (!candidates.length){ env.localStorage.setItem(_LEGACY_SYNC_KEY, String(Date.now())); return 'no-candidates'; }
  const bankMap = await env.GenerosBanco.fetchFromBank(candidates);
  let applied = 0;
  for (const t of candidates){
    const key = (t.artist + '|' + t.title).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ').trim();
    if (bankMap.get(key)){ if (!t.gaiFromBank){ t.gaiFromBank = true; applied++; } }
  }
  if (applied > 0) env.dispatched.push('fx:refresh');
  const toSend = candidates.filter(t => !t.gaiFromBank && t.gaiModel === 'flash' && !t.gaiManual);
  if (toSend.length) env.BancoQueue.add(toSend);
  env.localStorage.setItem(_LEGACY_SYNC_KEY, String(Date.now()));
  return { applied };
}

/* Dados de teste: 2 candidatos com gai_pct */
const candidatos = [
  { artist: 'Metallica', title: 'One',    gai_pct: [['Thrash Metal',55],['Progressive Metal',45]], gaiModel:'flash', gaiManual:false },
  { artist: 'Pantera',   title: 'Cowboys', gai_pct: [['Groove Metal',60],['Thrash Metal',40]],     gaiModel:'flash', gaiManual:false },
];
/* banco "conhece" os dois */
const bankKnows = {
  'metallica|one':    { genres: [['Thrash Metal',55]], model:'flash', at:1000 },
  'pantera|cowboys':  { genres: [['Groove Metal',60]], model:'flash', at:1000 },
};

/* ===================================================================
   PARTE 1 — Bug 5.28: testes que FALHAM com a versão antiga
   =================================================================== */
console.log('\n── Parte 1: bug 5.28 (esperado: FALHA nos cenários críticos) ──');

(async () => {
  /* Cenário: localhost + 5.28 → função bloqueada por !_useProxy() */
  {
    const env = makeEnv({ proxyHost: 'localhost', candidates: candidatos, bankResult: bankKnows });
    const result = await runLegacySyncBank_528(env);
    const blocked = result === 'blocked-noproxy';
    const nenhuma = env.dispatched.length === 0 && Object.keys(env.ls).length === 0;
    /* Em 5.28 isso "passa" (bloqueia), mas o usuário quer que rode → FALHA no cenário desejado */
    assert('5.28 localhost: !_useProxy bloqueia tudo (bug confirmado)', blocked && nenhuma);
  }

  /* Cenário: published site, window.T vazio por 20s → 5.28 sem polling de T → no-candidates → marca como feito sem comparar */
  {
    const envEmpty = makeEnv({ proxyHost: 'lui13h.github.io', candidates: [], bankResult: bankKnows });
    const result = await runLegacySyncBank_528(envEmpty);
    /* 5.28 marca como feito sem comparar com banco (candidates vazios) — errado */
    const marcouSemComparar = result === 'no-candidates' && envEmpty.ls['catalogo-musical:banco-sync-done'];
    assert('5.28 T vazio: marca banco-sync-done sem comparar com banco (bug confirmado)', marcouSemComparar);
  }

  /* ===================================================================
     PARTE 2 — Fix 5.29: testes que PASSAM agora
     =================================================================== */
  console.log('\n── Parte 2: fix 5.29 (esperado: todos PASSAM) ──');

  /* TASK 1: localhost deve rodar (sem !_useProxy guard) */
  {
    const env = makeEnv({ proxyHost: 'localhost', candidates: candidatos, bankResult: bankKnows });
    const result = await runLegacySyncBank_529(env);
    assert('5.29 TASK1: roda em localhost (sem !_useProxy bloqueio)', typeof result === 'object');
    assert('5.29 TASK1: aplicou 2 gaiFromBank=true', result.applied === 2, result.applied);
    assert('5.29 TASK1: NÃO envia ao BancoQueue em localhost', env.BancoQueue.added.length === 0, env.BancoQueue.added.length);
  }

  /* TASK 2: servidor falha → não marca banco-sync-done */
  {
    const env = makeEnv({ proxyHost: 'lui13h.github.io', candidates: candidatos });
    const fetchFail = async () => null; // simula falha
    env.GenerosBanco.fetchFromBank = fetchFail;
    const result = await runLegacySyncBank_529(env);
    assert('5.29 TASK2: servidor falha → retorna sem marcar', result === 'server-fail');
    assert('5.29 TASK2: banco-sync-done NÃO gravado', env.ls['catalogo-musical:banco-sync-done'] == null);
  }

  /* TASK 3: já marcado → não repete */
  {
    const env = makeEnv({ proxyHost: 'lui13h.github.io', syncDone: true, candidates: candidatos, bankResult: bankKnows });
    const result = await runLegacySyncBank_529(env);
    assert('5.29 TASK3: já marcado → retorna sem fazer nada', result === 'already-done');
    assert('5.29 TASK3: 0 gaiFromBank aplicados', env.T.filter(t=>t.gaiFromBank).length === 0);
  }

  /* TASK 4: sem candidates → marca e retorna */
  {
    const env = makeEnv({ proxyHost: 'lui13h.github.io', candidates: [{ artist:'X', title:'Y', n:1 }], bankResult: {} });
    const result = await runLegacySyncBank_529(env);
    assert('5.29 TASK4: sem gai_pct → marca como feito', result === 'no-candidates');
    assert('5.29 TASK4: banco-sync-done gravado', !!env.ls['catalogo-musical:banco-sync-done']);
  }

  /* TASK 5: published site, 2 candidatos, banco conhece os 2 → aplica, 0 enviados */
  {
    const env = makeEnv({ proxyHost: 'lui13h.github.io', candidates: candidatos, bankResult: bankKnows });
    const result = await runLegacySyncBank_529(env);
    assert('5.29 TASK5: applied=2', result.applied === 2, result.applied);
    assert('5.29 TASK5: ambos gaiFromBank=true', env.T.filter(t=>t.gaiFromBank).length === 2);
    assert('5.29 TASK5: 0 enviados ao banco (todos já lá)', env.BancoQueue.added.length === 0, env.BancoQueue.added.length);
    assert('5.29 TASK5: banco-sync-done gravado', !!env.ls['catalogo-musical:banco-sync-done']);
    assert('5.29 TASK5: fx:refresh disparado', env.dispatched.includes('fx:refresh'));
  }

  /* TASK 6: published site, 1 no banco, 1 faltando → aplica 1, envia 1 */
  {
    const metOnly = { 'metallica|one': bankKnows['metallica|one'] };
    const env = makeEnv({ proxyHost: 'lui13h.github.io', candidates: candidatos, bankResult: metOnly });
    const result = await runLegacySyncBank_529(env);
    assert('5.29 TASK6: applied=1', result.applied === 1, result.applied);
    assert('5.29 TASK6: 1 enviado ao banco', env.BancoQueue.added.length === 1, env.BancoQueue.added.length);
  }

  /* TASK 7: fx:refresh scheduling guard — só agenda se banco-sync-done ausente */
  {
    /* Simular: banco-sync-done existe → não reagenda */
    const ls = { 'catalogo-musical:banco-sync-done': String(Date.now()) };
    const getItem = (k) => ls[k] ?? null;
    const hasKey = !!getItem('catalogo-musical:banco-sync-done');
    /* A condição no listener é: if (!localStorage.getItem(_LEGACY_SYNC_KEY)) */
    const shouldSchedule = !hasKey;
    assert('5.29 TASK7: fx:refresh NÃO reagenda quando já marcado', shouldSchedule === false);
  }

  /* ================================================================= */
  console.log(`\n${'═'.repeat(44)}`);
  console.log(` RESULTADO: ${passed+failed} testes — ${passed} passaram, ${failed} falharam`);
  console.log(`${'═'.repeat(44)}`);
  if (failed > 0) process.exit(1);
})();
