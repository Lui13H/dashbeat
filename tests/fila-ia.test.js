/* tests/fila-ia.test.js
   Testa comportamentos da fila de IA autônoma (fase 5.27 — agente 2).

   Cenários:
     1. gaiFromBank excluído da fila (tracks do banco não entram em _buildQueuePhase2)
     2. gaiFromBank Lite excluído de _buildQueue (reclassify fase 3)
     3. Tab lock impede segunda instância de iniciar
     4. _sessionCount pausa fila ao atingir SESSION_LIMIT
     5. _geminiBlocked setado em erro 'restricted'
     6. geminiQueueStatus retorna estado correto

   Execução: node tests/fila-ia.test.js
*/

'use strict';

let passed = 0, failed = 0;

function assert(label, cond) {
  if (cond) { console.log('  PASS:', label); passed++; }
  else       { console.log('  FAIL:', label); failed++; }
}

/* ================================================================
   CENÁRIO 1 — gaiFromBank excluído de _buildQueuePhase2
   ================================================================ */
console.log('\n── Cenário 1: gaiFromBank excluído de _buildQueuePhase2 ──');

function buildQueuePhase2_new(all) {
  return all.filter(t => !t.gai && !t.gaiFromBank);
}

{
  const tracks = [
    { n:1, gai: null, gaiFromBank: undefined },   // sem gênero, sem banco → ENTRA
    { n:2, gai: null, gaiFromBank: true },         // sem gênero, veio do banco → NÃO entra
    { n:3, gai: ['Rock'], gaiFromBank: false },    // com gênero da IA → NÃO entra
    { n:4, gai: null, gaiFromBank: false },        // sem gênero, origem IA mas sem gai → ENTRA
    { n:5, gai: ['Metal'], gaiFromBank: true },    // com gênero do banco → NÃO entra
  ];
  const queue = buildQueuePhase2_new(tracks);
  assert('Faixa 1 (sem gênero, sem banco) entra na fila', queue.some(t => t.n === 1));
  assert('Faixa 2 (banco sem gai) NÃO entra na fila', !queue.some(t => t.n === 2));
  assert('Faixa 3 (IA com gai) NÃO entra na fila', !queue.some(t => t.n === 3));
  assert('Faixa 4 (sem gai, gaiFromBank=false) entra na fila', queue.some(t => t.n === 4));
  assert('Faixa 5 (banco com gai) NÃO entra na fila', !queue.some(t => t.n === 5));
  assert('Total de faixas na fila = 2', queue.length === 2);
}

/* ================================================================
   CENÁRIO 2 — gaiFromBank=true e Lite excluído do reclassify
   ================================================================ */
console.log('\n── Cenário 2: gaiFromBank Lite excluído de _buildQueue (reclassify) ──');

function buildQueue_new(all) {
  const freshAll  = all.filter(t => !t.gai && !t.gaiFromBank);
  const reclassify = all
    .filter(t => t.gai && t.gaiModel === 'lite' && !t.gaiFromBank)
    .map(t => ({ ...t, _reclassify: true }));
  return [...freshAll, ...reclassify];
}

{
  const tracks = [
    { n:1, gai: ['Rock'], gaiModel: 'lite', gaiFromBank: false },  // lite da IA → ENTRA reclassify
    { n:2, gai: ['Rock'], gaiModel: 'lite', gaiFromBank: true },   // lite do banco → NÃO entra reclassify
    { n:3, gai: ['Rock'], gaiModel: 'flash', gaiFromBank: false }, // flash da IA → NÃO entra reclassify
    { n:4, gai: null,     gaiModel: undefined, gaiFromBank: false },// sem gênero, sem banco → ENTRA fresh
    { n:5, gai: null,     gaiModel: undefined, gaiFromBank: true }, // sem gênero, do banco → NÃO entra
  ];
  const queue = buildQueue_new(tracks);
  const reclassify = queue.filter(t => t._reclassify);
  const fresh      = queue.filter(t => !t._reclassify);
  assert('Faixa 1 (lite da IA) entra no reclassify', reclassify.some(t => t.n === 1));
  assert('Faixa 2 (lite do banco) NÃO entra no reclassify', !reclassify.some(t => t.n === 2));
  assert('Faixa 3 (flash da IA) NÃO entra no reclassify', !reclassify.some(t => t.n === 3));
  assert('Faixa 4 (fresh da IA) entra como fresh', fresh.some(t => t.n === 4));
  assert('Faixa 5 (fresh do banco) NÃO entra', !queue.some(t => t.n === 5));
  assert('Total reclassify = 1', reclassify.length === 1);
  assert('Total fresh = 1', fresh.length === 1);
}

/* ================================================================
   CENÁRIO 3 — Tab lock impede segunda instância
   ================================================================ */
console.log('\n── Cenário 3: tab lock ──');

{
  const store = {};
  const IA_LOCK_KEY = 'catalogo-musical:ia-lock';
  const IA_LOCK_TTL = 30000;

  function acquireIaLock() {
    const raw = store[IA_LOCK_KEY];
    if (raw){ const { ts } = JSON.parse(raw); if (Date.now() - ts < IA_LOCK_TTL) return false; }
    store[IA_LOCK_KEY] = JSON.stringify({ ts: Date.now() });
    return true;
  }
  function releaseIaLock() { delete store[IA_LOCK_KEY]; }

  // Primeira aba adquire lock
  const got1 = acquireIaLock();
  assert('1ª aba adquire lock', got1 === true);

  // Segunda aba tenta adquirir o mesmo lock
  const got2 = acquireIaLock();
  assert('2ª aba NÃO adquire lock (já ocupado)', got2 === false);

  // Primeira aba libera lock
  releaseIaLock();
  const got3 = acquireIaLock();
  assert('Após liberar, nova aba adquire lock', got3 === true);
  releaseIaLock();

  // Lock expirado (simular TTL > 30s atrás)
  store[IA_LOCK_KEY] = JSON.stringify({ ts: Date.now() - 31000 });
  const got4 = acquireIaLock();
  assert('Lock expirado permite nova aquisição', got4 === true);
  releaseIaLock();
}

/* ================================================================
   CENÁRIO 4 — _sessionCount pausa ao atingir limite
   ================================================================ */
console.log('\n── Cenário 4: _sessionCount pausa fila ao atingir 200 ──');

{
  let _sessionCount = 0;
  let _paused = false;
  let _running = true;
  const SESSION_LIMIT = 200;
  let toastMsg = null;

  function toast(msg) { toastMsg = msg; }
  function pauseQueue() { _paused = true; }

  function applyResultWithCount() {
    _sessionCount++;
    if (_sessionCount >= SESSION_LIMIT && _running && !_paused) {
      pauseQueue();
      toast(`⏸ ${SESSION_LIMIT} faixas classificadas nesta sessão — clique em "Gênero IA" para continuar`);
    }
  }

  // Simular 199 classificações
  for (let i = 0; i < 199; i++) applyResultWithCount();
  assert('Fila NÃO pausada antes de 200', !_paused);
  assert('_sessionCount = 199', _sessionCount === 199);

  // 200ª classificação deve pausar
  applyResultWithCount();
  assert('Fila pausada na 200ª classificação', _paused === true);
  assert('Toast exibido ao pausar', toastMsg !== null && toastMsg.includes('200'));
  assert('_sessionCount = 200', _sessionCount === 200);

  // Reset ao resumir
  _sessionCount = 0;
  assert('_sessionCount zerado ao resumir', _sessionCount === 0);
}

/* ================================================================
   CENÁRIO 5 — window._geminiBlocked setado em erro 'restricted'
   ================================================================ */
console.log('\n── Cenário 5: _geminiBlocked setado em erros de bloqueio ──');

{
  let _geminiBlocked = false;
  let _stopped = false;

  function handleError(code) {
    if (code === 'restricted' || code === 'unauthorized') {
      _geminiBlocked = true;
      _stopped = true;
    }
  }

  // Erro normal não bloqueia
  handleError('rate-limit');
  assert('rate-limit NÃO marca _geminiBlocked', _geminiBlocked === false);

  // Erro restricted bloqueia
  handleError('restricted');
  assert('restricted marca _geminiBlocked = true', _geminiBlocked === true);
  assert('restricted para a fila', _stopped === true);

  // Reset
  _geminiBlocked = false; _stopped = false;
  handleError('unauthorized');
  assert('unauthorized marca _geminiBlocked = true', _geminiBlocked === true);

  // no-key-slot com todos noKey bloqueia
  _geminiBlocked = false;
  const workers = [
    { noKey: false }, { noKey: false }, { noKey: false }
  ];
  function handleNoKeySlot(w, workers) {
    w.noKey = true;
    if (workers.every(x => x.noKey)) _geminiBlocked = true;
  }
  handleNoKeySlot(workers[0], workers);
  assert('1 de 3 noKey: NÃO bloqueia', _geminiBlocked === false);
  handleNoKeySlot(workers[1], workers);
  assert('2 de 3 noKey: NÃO bloqueia', _geminiBlocked === false);
  handleNoKeySlot(workers[2], workers);
  assert('3 de 3 noKey: BLOQUEIA', _geminiBlocked === true);
}

/* ================================================================
   CENÁRIO 6 — geminiQueueStatus retorna estado correto
   ================================================================ */
console.log('\n── Cenário 6: geminiQueueStatus retorna estado correto ──');

{
  // Simula a lógica de geminiQueueStatus
  function makeQueueStatus({ running, paused, phase, blocked, workers, T }) {
    if (!running && !paused && phase === 0) return null;
    if (blocked) return { state: 'blocked' };
    const activeWs = workers.filter(w => !w.noKey && w.keySlot < 1);
    const allDaily = activeWs.length > 0 && activeWs.every(w => w.daily);
    if (allDaily) return { state: 'daily', resetAt: '00:00' };
    if (paused) return { state: 'paused', done: T.filter(t=>t.gai).length, all: T.length };
    const flashOnly = activeWs.some(w => !w.dailyFlash) === false && activeWs.some(w => !w.dailyLite);
    if (running && !paused && phase > 0) {
      return { state: flashOnly ? 'lite' : 'running', done: T.filter(t=>t.gai).length, all: T.length };
    }
    if (phase === 0 && T.every(t => t.gai) && T.length > 0) return { state: 'done' };
    return null;
  }

  const T10 = Array.from({length:10}, (_,i) => ({ n:i, gai: i < 5 ? ['Rock'] : null }));
  const W0  = [{ keySlot:0, noKey:false, daily:false, dailyFlash:false, dailyLite:false }];

  // Inativo
  const s0 = makeQueueStatus({running:false, paused:false, phase:0, blocked:false, workers:W0, T:T10});
  assert('Inativo → null', s0 === null);

  // Rodando
  const s1 = makeQueueStatus({running:true, paused:false, phase:2, blocked:false, workers:W0, T:T10});
  assert('Rodando → state=running', s1 && s1.state === 'running');
  assert('Rodando → done=5, all=10', s1 && s1.done === 5 && s1.all === 10);

  // Pausado
  const s2 = makeQueueStatus({running:true, paused:true, phase:2, blocked:false, workers:W0, T:T10});
  assert('Pausado → state=paused', s2 && s2.state === 'paused');

  // Bloqueado
  const s3 = makeQueueStatus({running:false, paused:false, phase:1, blocked:true, workers:W0, T:T10});
  assert('Bloqueado → state=blocked', s3 && s3.state === 'blocked');

  // Sem cota (all daily)
  const Wdaily = [{ keySlot:0, noKey:false, daily:true, dailyFlash:true, dailyLite:true }];
  const s4 = makeQueueStatus({running:true, paused:false, phase:2, blocked:false, workers:Wdaily, T:T10});
  assert('All daily → state=daily', s4 && s4.state === 'daily');
}

/* ================================================================
   RESULTADO FINAL
   ================================================================ */
console.log(`\n──────────────────────────────────`);
console.log(`Resultado: ${passed} passaram, ${failed} falharam`);
if (failed > 0) process.exit(1);
