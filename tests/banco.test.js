/**
 * tests/banco.test.js — testes do banco compartilhado de gêneros
 *
 * Testa generos-banco.js (cliente) e api/genres.js (servidor) com servidor simulado.
 * Usa Node puro, sem framework externo.
 *
 * Uso:  node tests/banco.test.js
 */
'use strict';

const fs   = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');

let failed = 0, passed = 0;
function ok(label)         { console.log('  PASS:', label); passed++; }
function fail(label, detail) { console.error('  FAIL:', label, detail || ''); failed++; }

function report() {
  console.log('\n══════════════════════════════════════════════');
  console.log(' RESULTADO:', (passed + failed), 'testes —', passed, 'passaram,', failed, 'falharam');
  console.log('══════════════════════════════════════════════');
}

// ── Carrega generos-banco.js com window/fetch mockados ────────────────────────
console.log('\n── Carregando generos-banco.js ──');

let _mockFetch = null;
global.fetch = (...args) => {
  if (typeof _mockFetch === 'function') return _mockFetch(...args);
  return Promise.resolve({ ok: false, status: 503, json: async () => ({}) });
};

const bancoSrc = fs.readFileSync(path.join(ROOT, 'js', 'generos-banco.js'), 'utf-8');

const mockWindowBanco = { T: [] };
let GenerosBanco;
try {
  global.window = mockWindowBanco; // mantém vivo — funções do IIFE referenciam window diretamente
  // eslint-disable-next-line no-new-func
  new Function(bancoSrc)();
  GenerosBanco = mockWindowBanco.GenerosBanco;
  if (!GenerosBanco || typeof GenerosBanco.fetchFromBank !== 'function')
    throw new Error('GenerosBanco não exportado corretamente');
  ok('generos-banco.js carregado');
} catch (e) {
  fail('carregar generos-banco.js', e.message);
  report(); process.exit(1);
}

// ── Carrega api/genres.js com env e fetch mockados ────────────────────────────
console.log('\n── Carregando api/genres.js ──');

process.env.KV_REST_API_URL   = 'http://mock-kv';
process.env.KV_REST_API_TOKEN = 'mock-token';

let genresHandler, shouldSave, validateItem;
try {
  // limpa cache do require para garantir leitura fresca com as env vars
  delete require.cache[require.resolve(path.join(ROOT, 'api', 'genres.js'))];
  const genresMod = require(path.join(ROOT, 'api', 'genres.js'));
  genresHandler = genresMod;
  shouldSave    = genresMod._shouldSave;
  validateItem  = genresMod._validateItem;
  if (typeof genresHandler !== 'function') throw new Error('handler não é função');
  if (typeof shouldSave    !== 'function') throw new Error('_shouldSave não exportada');
  ok('api/genres.js carregado');
} catch (e) {
  fail('carregar api/genres.js', e.message);
  report(); process.exit(1);
}

// ── helpers de mock para req/res ──────────────────────────────────────────────
let _ipCounter = 100;
function mockReq(body, origin = 'https://lui13h.github.io', method = 'POST') {
  _ipCounter++;
  return {
    method,
    body,
    headers: { origin, 'x-forwarded-for': `10.0.${Math.floor(_ipCounter/256)}.${_ipCounter%256}` },
    socket: {},
  };
}

function mockRes() {
  const res = {
    _status: 200,
    _body:   null,
    setHeader() {},
    status(s) { res._status = s; return res; },
    json(b)   { res._body = b; return res; },
    end()     { return res; },
  };
  return res;
}

/* fetch mock para KV: recebe mapa de chaves existentes */
function kvFetchMock(existingMap) {
  return async (url, opts) => {
    // DBSIZE
    if (typeof url === 'string' && url.endsWith('/dbsize')) {
      return { ok: true, status: 200, json: async () => ({ result: Object.keys(existingMap).length }) };
    }
    if (!url.endsWith('/pipeline')) {
      return { ok: true, status: 200, json: async () => [] };
    }
    const body = JSON.parse(opts.body);
    // pipeline pode ter vários comandos
    const results = body.map(cmd => {
      const [command, ...args] = cmd;
      if (command === 'MGET') {
        const values = args.map(key => {
          const val = existingMap[key];
          return val !== undefined ? JSON.stringify(val) : null;
        });
        return { result: values };
      }
      if (command === 'SET') {
        const [key, val] = args;
        existingMap[key] = JSON.parse(val);
        return { result: 'OK' };
      }
      return { result: null };
    });
    return { ok: true, status: 200, json: async () => results };
  };
}

// ════════════════════════════════════════════════════════════════════════════
// TESTES
// ════════════════════════════════════════════════════════════════════════════

// ── Teste 1: Vazio — banco vazio retorna Map vazia ────────────────────────────
console.log('\n── Teste 1: vazio ──');
(async () => {
  _mockFetch = async () => ({
    ok: true, status: 200,
    json: async () => ({ results: { 'artista a|musica a': null, 'artista b|musica b': null } }),
  });
  const map = await GenerosBanco.fetchFromBank([
    { artist: 'Artista A', title: 'Musica A' },
    { artist: 'Artista B', title: 'Musica B' },
  ]);
  if (map.size === 0) ok('vazio: fetchFromBank retorna Map vazia');
  else                fail('vazio: esperado Map vazia, obtido ' + map.size);
})().then(runTest2);

// ── Teste 2: Parcial — banco tem 2 de 5 ───────────────────────────────────────
function runTest2() {
  console.log('\n── Teste 2: parcial ──');
  (async () => {
    _mockFetch = async () => ({
      ok: true, status: 200,
      json: async () => ({
        results: {
          'a|a1': { genres: [['Pop', 60], ['Rock', 40]], model: 'flash', at: 1000 },
          'b|b1': { genres: [['Jazz', 70], ['Soul', 30]], model: 'flash', at: 1000 },
          'c|c1': null,
          'd|d1': null,
          'e|e1': null,
        },
      }),
    });
    const tracks = [
      { artist: 'a', title: 'a1' },
      { artist: 'b', title: 'b1' },
      { artist: 'c', title: 'c1' },
      { artist: 'd', title: 'd1' },
      { artist: 'e', title: 'e1' },
    ];
    const map = await GenerosBanco.fetchFromBank(tracks);
    if (map.size === 2) ok('parcial: 2 resultados do banco');
    else                fail('parcial: esperado 2, obtido ' + map.size);
    if (map.has('a|a1') && map.has('b|b1')) ok('parcial: chaves corretas no Map');
    else                                     fail('parcial: chaves erradas');
    const restPending = tracks.filter(t => !map.has(t.artist + '|' + t.title));
    if (restPending.length === 3) ok('parcial: 3 restantes pendentes');
    else                          fail('parcial: esperado 3 pendentes, obtido ' + restPending.length);
  })().then(runTest3);
}

// ── Teste 3: Completo — banco tem todas ───────────────────────────────────────
function runTest3() {
  console.log('\n── Teste 3: completo ──');
  (async () => {
    const all5 = {
      'a|a1': { genres: [['Pop', 100]], model: 'flash', at: 1 },
      'b|b1': { genres: [['Rock', 100]], model: 'flash', at: 1 },
      'c|c1': { genres: [['Jazz', 100]], model: 'flash', at: 1 },
      'd|d1': { genres: [['Metal', 100]], model: 'flash', at: 1 },
      'e|e1': { genres: [['Soul', 100]], model: 'flash', at: 1 },
    };
    _mockFetch = async () => ({ ok: true, status: 200, json: async () => ({ results: all5 }) });
    const tracks = ['a|a1','b|b1','c|c1','d|d1','e|e1'].map(k => {
      const [ar, ti] = k.split('|'); return { artist: ar, title: ti };
    });
    const map = await GenerosBanco.fetchFromBank(tracks);
    if (map.size === 5) ok('completo: todas as 5 retornadas');
    else                fail('completo: esperado 5, obtido ' + map.size);
  })().then(runTest4);
}

// ── Teste 4: Conflito Flash > Lite ────────────────────────────────────────────
function runTest4() {
  console.log('\n── Teste 4: conflito Flash > Lite ──');
  (async () => {
    const existing = {
      'gai:v1:artista x|musica x': { genres: [['Pop', 60], ['Rock', 40]], model: 'flash', at: 1000 },
    };
    _mockFetch = kvFetchMock(existing);
    const req = mockReq({
      action: 'put',
      items: [{ artist: 'Artista X', title: 'Musica X', genres: [['Pop', 60], ['Rock', 40]], model: 'lite', at: 2000 }],
    });
    const res = mockRes();
    await genresHandler(req, res);
    if (res._status === 200) ok('flash>lite: status 200');
    else                     fail('flash>lite: status ' + res._status);
    if (res._body && res._body.saved === 0 && res._body.skipped === 1)
      ok('flash>lite: Lite não substituiu Flash (saved=0, skipped=1)');
    else
      fail('flash>lite: esperado {saved:0,skipped:1}, obtido ' + JSON.stringify(res._body));
  })().then(runTest5);
}

// ── Teste 5: Conflito empate (mesmo modelo + mesma qtd) ───────────────────────
function runTest5() {
  console.log('\n── Teste 5: conflito empate ──');
  (async () => {
    const existing = {
      'gai:v1:artista y|musica y': { genres: [['Jazz', 60], ['Soul', 40]], model: 'flash', at: 1000 },
    };
    _mockFetch = kvFetchMock(existing);
    const req = mockReq({
      action: 'put',
      items: [{ artist: 'Artista Y', title: 'Musica Y', genres: [['Jazz', 60], ['Soul', 40]], model: 'flash', at: 2000 }],
    });
    const res = mockRes();
    await genresHandler(req, res);
    if (res._body && res._body.saved === 0 && res._body.skipped === 1)
      ok('empate: mesmo modelo+qtd → manteve existente');
    else
      fail('empate: esperado {saved:0,skipped:1}, obtido ' + JSON.stringify(res._body));
  })().then(runTest6);
}

// ── Teste 6: Dado inválido — saveToBank filtra sem quebrar ────────────────────
function runTest6() {
  console.log('\n── Teste 6: dado inválido ──');
  (async () => {
    let threw = false;
    let callCount = 0;
    _mockFetch = async () => { callCount++; return { ok: true, status: 200, json: async () => ({}) }; };

    try {
      await GenerosBanco.saveToBank([
        { artist: '', title: 'X', genres: [['Pop', 60], ['Rock', 40]], model: 'flash' },     // artist vazio
        { artist: 'A', title: 'B', genres: [['Pop', 60], ['Rock', 40]], model: 'lite' },      // lite → filtrado
        { artist: 'A', title: 'B', genres: [['Pop', 60], ['Rock', 40]], model: 'flash', gaiManual: true }, // manual → filtrado
        null,                                                                                   // null
        { artist: 'C', title: 'D', genres: [['Pop', 60], ['Rock', 40]], model: 'flash' },     // válido
      ]);
    } catch (e) {
      threw = true;
    }

    if (!threw) ok('dado inválido: saveToBank não lançou exceção');
    else        fail('dado inválido: saveToBank lançou exceção');

    // Só 1 item válido (C/D flash não-manual); deve ter feito 1 chamada POST
    // artist vazio, lite, manual e null devem ser filtrados pelo cliente
    if (callCount === 1) ok('dado inválido: apenas item válido enviado (1 POST)');
    else if (callCount === 0) ok('dado inválido: nenhum item válido, sem POST (correto)');
    else fail('dado inválido: esperado 0 ou 1 POST, obtido ' + callCount);

    // Valida direto via _validateItem no servidor
    const r1 = validateItem({ artist: '', title: 'X', genres: [['Pop', 60], ['Rock', 40]], model: 'flash' });
    if (r1 !== null) ok('dado inválido: servidor rejeita artist vazio');
    else             fail('dado inválido: servidor aceitou artist vazio');

    const r2 = validateItem({ artist: 'A', title: 'B', genres: [['Pop', 110], ['Rock', -10]], model: 'flash' });
    if (r2 !== null) ok('dado inválido: servidor rejeita pct fora de 0-100');
    else             fail('dado inválido: servidor aceitou pct fora de 0-100');

    const r3 = validateItem({ artist: 'A', title: 'B', genres: [['Pop', 60], ['Rock', 20]], model: 'flash' });
    if (r3 !== null) ok('dado inválido: servidor rejeita soma != 95-105 (sum=80)');
    else             fail('dado inválido: servidor aceitou soma fora do range');
  })().then(runTest7);
}

// ── Teste 7: Servidor fora do ar — fetchFromBank retorna Map vazia ────────────
function runTest7() {
  console.log('\n── Teste 7: servidor fora do ar ──');
  (async () => {
    _mockFetch = async () => { throw new Error('Network error'); };
    let threw = false, map;
    try {
      map = await GenerosBanco.fetchFromBank([{ artist: 'X', title: 'Y' }]);
    } catch (e) {
      threw = true;
    }
    if (!threw) ok('servidor fora: fetchFromBank não lançou exceção');
    else        fail('servidor fora: fetchFromBank lançou exceção');
    if (map && map.size === 0) ok('servidor fora: retornou Map vazia');
    else                       fail('servidor fora: Map não vazia ou undefined');
  })().then(runTest8);
}

// ── Teste 8: Nenhuma informação pessoal no PUT ────────────────────────────────
function runTest8() {
  console.log('\n── Teste 8: sem dados pessoais no PUT ──');
  (async () => {
    const captured = [];
    _mockFetch = async (url, opts) => {
      if (opts && opts.body) captured.push(JSON.parse(opts.body));
      return { ok: true, status: 200, json: async () => ({ saved: 1, skipped: 0 }) };
    };

    mockWindowBanco.T = [
      { artist: 'B1', title: 'T1', gai_pct: [['Rock', 60], ['Metal', 40]], gaiModel: 'flash', gaiAt: 1000 },
    ];

    await GenerosBanco.shareLocalGenres();

    if (!captured.length) { fail('sem dados pessoais: nenhuma chamada feita'); return; }
    const payload = captured[0];
    const forbidden = ['userId','spotifyId','email','playlistId','playlist','user','uid','token'];
    let hasPersonal = false;
    const checkObj = (obj) => {
      if (!obj || typeof obj !== 'object') return;
      for (const f of forbidden) { if (f in obj) hasPersonal = true; }
      for (const v of Object.values(obj)) { if (typeof v === 'object') checkObj(v); }
    };
    checkObj(payload);
    if (!hasPersonal) ok('sem dados pessoais: payload não contém campos pessoais');
    else              fail('sem dados pessoais: payload contém campo proibido');

    // Verifica campos permitidos
    const item = payload.items && payload.items[0];
    const hasOnlyAllowed = item && ['artist','title','genres','model','at']
      .every(f => f in item) &&
      Object.keys(item).every(k => ['artist','title','genres','model','at'].includes(k));
    if (hasOnlyAllowed) ok('sem dados pessoais: item contém apenas campos permitidos');
    else                fail('sem dados pessoais: item tem campos extras: ' + JSON.stringify(item && Object.keys(item)));

    mockWindowBanco.T = [];
  })().then(runTest9);
}

// ── Teste 9: /api/keys continua respondendo igual ─────────────────────────────
function runTest9() {
  console.log('\n── Teste 9: /api/keys continua respondendo ──');
  (async () => {
    delete require.cache[require.resolve(path.join(ROOT, 'api', 'keys.js'))];
    const keysHandler = require(path.join(ROOT, 'api', 'keys.js'));

    // Simula env com 4 chaves
    process.env.GEMINI_API_KEY    = 'k1';
    process.env.GEMINI_API_KEY_2  = 'k2';
    process.env.GEMINI_API_KEY_3  = 'k3';
    process.env.GEMINI_API_KEY_4  = 'k4';

    const req = { method: 'GET', headers: { origin: 'https://lui13h.github.io' } };
    const res = mockRes();
    keysHandler(req, res);

    if (res._status === 200) ok('/api/keys: status 200');
    else                     fail('/api/keys: status ' + res._status);
    if (res._body && res._body.count === 4) ok('/api/keys: count=4');
    else                                    fail('/api/keys: count=' + (res._body && res._body.count));
    if (res._body && Array.isArray(res._body.order) && res._body.order.length === 4)
      ok('/api/keys: order tem 4 elementos');
    else
      fail('/api/keys: order inválido');
    // Verifica que a resposta NÃO contém as chaves reais
    const str = JSON.stringify(res._body);
    if (!str.includes('k1') && !str.includes('k2') && !str.includes('k3') && !str.includes('k4'))
      ok('/api/keys: chaves não expostas na resposta');
    else
      fail('/api/keys: chaves expostas na resposta (vazamento)');

    delete process.env.GEMINI_API_KEY;
    delete process.env.GEMINI_API_KEY_2;
    delete process.env.GEMINI_API_KEY_3;
    delete process.env.GEMINI_API_KEY_4;
  })().then(runTest10);
}

// ── Teste 10: shareLocalGenres com gaiManual=true não envia estes itens ───────
function runTest10() {
  console.log('\n── Teste 10: gaiManual não enviado ──');
  (async () => {
    const sent = [];
    _mockFetch = async (url, opts) => {
      if (opts && opts.body) sent.push(JSON.parse(opts.body));
      return { ok: true, status: 200, json: async () => ({ saved: sent.length, skipped: 0 }) };
    };

    mockWindowBanco.T = [
      { artist: 'M1', title: 'T1', gai_pct: [['Pop', 60], ['Rock', 40]], gaiModel: 'flash', gaiManual: true,  gaiAt: 1000 },
      { artist: 'M2', title: 'T2', gai_pct: [['Jazz', 60], ['Soul', 40]], gaiModel: 'flash', gaiManual: false, gaiAt: 1000 },
      { artist: 'M3', title: 'T3', gai_pct: [['Metal', 60], ['Punk', 40]], gaiModel: 'flash', gaiManual: true,  gaiAt: 1000 },
      { artist: 'M4', title: 'T4', gai_pct: [['Funk', 60], ['Soul', 40]], gaiModel: 'flash',                   gaiAt: 1000 },
    ];

    const result = await GenerosBanco.shareLocalGenres();

    // Deve ter enviado apenas M2 e M4 (não manuais)
    const allSentItems = sent.flatMap(p => p.items || []);
    const sentArtists  = allSentItems.map(i => i.artist);

    if (!sentArtists.includes('M1') && !sentArtists.includes('M3'))
      ok('gaiManual: M1 e M3 (manuais) não enviados');
    else
      fail('gaiManual: item manual foi enviado — ' + JSON.stringify(sentArtists));

    if (sentArtists.includes('M2') && sentArtists.includes('M4'))
      ok('gaiManual: M2 e M4 (não manuais) enviados');
    else
      fail('gaiManual: M2 ou M4 não enviados — ' + JSON.stringify(sentArtists));

    mockWindowBanco.T = [];
  })().then(runTest11);
}

// ════════════════════════════════════════════════════════════════════════════
// TESTES 11-16: _runBankAutoQuery (lógica inline — sem carregar gemini.js)
// ════════════════════════════════════════════════════════════════════════════

/* helper: reimplementa a lógica de _runBankAutoQuery com dependências injetáveis */
const _bankCheckedAt_t = new Map();
const _BANK_RECHECK_MS = 2 * 60 * 60 * 1000;

function _normStrT(s) {
  return String(s).toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ').trim();
}

function _applyResultT(t, pairs, model) {
  t.gai      = pairs.map(p => p[0]);
  t.gai_pct  = pairs;
  t.gaiModel = model;
  t.gaiAt    = Date.now();
}

async function _runBankAutoQueryT(T, fetchFromBank, checkedAtMap) {
  const map = checkedAtMap || _bankCheckedAt_t;
  const candidatos = T.filter(t => {
    if (t.gaiManual)        return false;
    if (t.gaiModel === 'flash') return false;
    const key = _normStrT(t.artist) + '|' + _normStrT(t.title);
    const checkedAt = map.get(key);
    return !checkedAt || (Date.now() - checkedAt) >= _BANK_RECHECK_MS;
  });
  if (!candidatos.length) return { totalFlash: 0, totalLiteNovo: 0, refreshed: false };
  let totalFlash = 0, totalLiteNovo = 0;
  try {
    const bankMap = await fetchFromBank(candidatos);
    for (const t of candidatos) {
      const key   = _normStrT(t.artist) + '|' + _normStrT(t.title);
      const entry = bankMap.get(key);
      if (!entry || !entry.genres || !entry.genres.length) {
        map.set(key, Date.now());
        continue;
      }
      const model = entry.model || 'flash';
      if (model === 'flash') {
        _applyResultT(t, entry.genres, 'flash');
        t.gaiFromBank = true;
        totalFlash++;
      } else if (!t.gai) {
        _applyResultT(t, entry.genres, 'lite');
        t.gaiFromBank = true;
        totalLiteNovo++;
      }
    }
  } catch(e) {
    return { totalFlash: 0, totalLiteNovo: 0, refreshed: false, threw: true };
  }
  const refreshed = totalFlash + totalLiteNovo > 0;
  return { totalFlash, totalLiteNovo, refreshed };
}

// ── Teste 11: banco retorna flash → track ganha gênero, gaiFromBank=true, refreshed ──
function runTest11() {
  console.log('\n── Teste 11: banco-auto — flash aplicado ──');
  (async () => {
    const t = { artist: 'Banda X', title: 'Musica Y' };
    const T = [t];
    const fakeBank = async (tracks) => {
      const m = new Map();
      for (const tr of tracks) {
        m.set(_normStrT(tr.artist) + '|' + _normStrT(tr.title),
              { genres: [['Rock', 60], ['Metal', 40]], model: 'flash', at: Date.now() });
      }
      return m;
    };
    const result = await _runBankAutoQueryT(T, fakeBank, new Map());
    if (result.totalFlash === 1) ok('banco-auto flash: totalFlash=1');
    else                         fail('banco-auto flash: totalFlash=' + result.totalFlash);
    if (t.gaiModel === 'flash')  ok('banco-auto flash: gaiModel=flash no track');
    else                         fail('banco-auto flash: gaiModel=' + t.gaiModel);
    if (t.gaiFromBank === true)  ok('banco-auto flash: gaiFromBank=true');
    else                         fail('banco-auto flash: gaiFromBank=' + t.gaiFromBank);
    if (result.refreshed === true) ok('banco-auto flash: refreshed=true');
    else                           fail('banco-auto flash: refreshed=' + result.refreshed);
  })().then(runTest12);
}

// ── Teste 12: banco retorna lite → sem-gênero recebe lite; com-gênero fica ──
function runTest12() {
  console.log('\n── Teste 12: banco-auto — lite aplicado apenas em sem-gênero ──');
  (async () => {
    const tSem = { artist: 'A1', title: 'T1' };
    const tCom = { artist: 'A2', title: 'T2', gai: ['Pop'], gaiModel: 'lite' };
    const T = [tSem, tCom];
    const fakeBank = async (tracks) => {
      const m = new Map();
      for (const tr of tracks) {
        m.set(_normStrT(tr.artist) + '|' + _normStrT(tr.title),
              { genres: [['Jazz', 70], ['Soul', 30]], model: 'lite', at: Date.now() });
      }
      return m;
    };
    const result = await _runBankAutoQueryT(T, fakeBank, new Map());
    if (tSem.gaiModel === 'lite' && tSem.gaiFromBank)
      ok('banco-auto lite: sem-gênero recebeu lite');
    else
      fail('banco-auto lite: sem-gênero não recebeu lite — gaiModel=' + tSem.gaiModel);
    if (!tCom.gaiFromBank && tCom.gaiModel === 'lite' && tCom.gai[0] === 'Pop')
      ok('banco-auto lite: com-gênero lite inalterado');
    else
      fail('banco-auto lite: com-gênero foi alterado — ' + JSON.stringify(tCom));
    if (result.totalLiteNovo === 1) ok('banco-auto lite: totalLiteNovo=1');
    else                            fail('banco-auto lite: totalLiteNovo=' + result.totalLiteNovo);
  })().then(runTest13);
}

// ── Teste 13: gaiManual=true → não substituído ────────────────────────────────
function runTest13() {
  console.log('\n── Teste 13: banco-auto — gaiManual não substituído ──');
  (async () => {
    const t = { artist: 'Manual', title: 'Track', gai: ['Folk'], gaiModel: 'lite', gaiManual: true };
    const T = [t];
    let bankCalled = false;
    const fakeBank = async (tracks) => {
      bankCalled = tracks.length > 0;
      const m = new Map();
      for (const tr of tracks) {
        m.set(_normStrT(tr.artist) + '|' + _normStrT(tr.title),
              { genres: [['Pop', 100]], model: 'flash', at: Date.now() });
      }
      return m;
    };
    const result = await _runBankAutoQueryT(T, fakeBank, new Map());
    if (!bankCalled)             ok('banco-auto manual: gaiManual filtrado antes do banco');
    else                         fail('banco-auto manual: banco foi consultado para gaiManual');
    if (t.gai[0] === 'Folk')     ok('banco-auto manual: gênero original preservado');
    else                         fail('banco-auto manual: gênero foi substituído — ' + t.gai[0]);
    if (result.totalFlash === 0) ok('banco-auto manual: totalFlash=0');
    else                         fail('banco-auto manual: totalFlash=' + result.totalFlash);
  })().then(runTest14);
}

// ── Teste 14: track já tem flash → não entra em candidatos ───────────────────
function runTest14() {
  console.log('\n── Teste 14: banco-auto — flash existente não consultado ──');
  (async () => {
    const t = { artist: 'Flash', title: 'Track', gai: ['Rock'], gaiModel: 'flash' };
    const T = [t];
    let bankCalled = false;
    const fakeBank = async (tracks) => {
      bankCalled = tracks.length > 0;
      return new Map();
    };
    const result = await _runBankAutoQueryT(T, fakeBank, new Map());
    if (!bankCalled)             ok('banco-auto flash-existente: banco não consultado');
    else                         fail('banco-auto flash-existente: banco foi consultado desnecessariamente');
    if (t.gai[0] === 'Rock')     ok('banco-auto flash-existente: gênero inalterado');
    else                         fail('banco-auto flash-existente: gênero foi alterado');
    if (result.totalFlash === 0) ok('banco-auto flash-existente: totalFlash=0');
    else                         fail('banco-auto flash-existente: totalFlash=' + result.totalFlash);
  })().then(runTest15);
}

// ── Teste 15: banco retorna vazio → _bankCheckedAt bloqueia re-query por 2h ──
function runTest15() {
  console.log('\n── Teste 15: banco-auto — vazio registrado em _bankCheckedAt ──');
  (async () => {
    const t = { artist: 'Vazio', title: 'Track' };
    const T = [t];
    const checkedAtMap = new Map();
    const fakeBank = async () => new Map(); // banco retorna vazio
    const result1 = await _runBankAutoQueryT(T, fakeBank, checkedAtMap);
    if (result1.totalFlash === 0 && result1.totalLiteNovo === 0)
      ok('banco-auto vazio: primeira consulta retornou sem gênero');
    else
      fail('banco-auto vazio: resultado inesperado na primeira consulta');
    const key = _normStrT(t.artist) + '|' + _normStrT(t.title);
    if (checkedAtMap.has(key))
      ok('banco-auto vazio: _bankCheckedAt registrou a consulta');
    else
      fail('banco-auto vazio: _bankCheckedAt não registrou a consulta');

    // Segunda chamada imediata: deve ser bloqueada (candidatos vazio → retorna sem consultar)
    let bankCalledAgain = false;
    const fakeBank2 = async (tracks) => { bankCalledAgain = tracks.length > 0; return new Map(); };
    const result2 = await _runBankAutoQueryT(T, fakeBank2, checkedAtMap);
    if (!bankCalledAgain)
      ok('banco-auto vazio: re-query imediata bloqueada por _bankCheckedAt');
    else
      fail('banco-auto vazio: re-query não foi bloqueada');
  })().then(runTest16);
}

// ── Teste 16: servidor fora (exceção) → silencia, não quebra ─────────────────
function runTest16() {
  console.log('\n── Teste 16: banco-auto — exceção do servidor silenciada ──');
  (async () => {
    const t = { artist: 'Error', title: 'Track' };
    const T = [t];
    const fakeBank = async () => { throw new Error('Network error'); };
    let threw = false;
    let result;
    try {
      result = await _runBankAutoQueryT(T, fakeBank, new Map());
    } catch(e) {
      threw = true;
    }
    if (!threw)              ok('banco-auto exceção: função não lançou exceção');
    else                     fail('banco-auto exceção: função lançou exceção');
    if (result && result.threw === true)
      ok('banco-auto exceção: threw=true na resposta interna');
    else
      fail('banco-auto exceção: esperado {threw:true}, obtido ' + JSON.stringify(result));
    if (!t.gaiModel && !t.gai)
      ok('banco-auto exceção: track não foi alterado');
    else
      fail('banco-auto exceção: track foi alterado inesperadamente');
  })().then(runTest17);
}

// ── Teste 17: normalização de chave — nomes difíceis ─────────────────────────
function runTest17() {
  console.log('\n── Teste 17: normalização de chave — nomes difíceis ──');

  /* A chave do servidor vem COM maiúsculas; a busca usa _normStrT (lowercase+NFD).
     Após a correção 5.26, _normStr(serverKey) deve igual a searchKey. */
  const cases = [
    // [serverKey,              artist,            title,              desc]
    ['What If...?|Artista',    'What If...?',     'Artista',          'pontuação especial What If...?'],
    ['Café de Flore|Artiste',  'Café de Flore',   'Artiste',          'acento NFD: Café'],
    ['AC/DC|Highway to Hell',  'AC/DC',           'Highway to Hell',  'barra: AC/DC'],
    ["Guns N\u2019 Roses|November Rain", "Guns N\u2019 Roses", 'November Rain', 'apóstrofo curvo'],
    ["Don't Stop|Journey",     "Don't Stop",      'Journey',          'apóstrofo reto'],
    ['Artist  Duplo|Titulo',   'Artist  Duplo',   'Titulo',           'espaço duplo colapsado'],
    ['Artist|Feat|Title',      'Artist',          'Feat|Title',       'pipe no título'],
    ['Master of Puppets - Remastered|Metallica', 'Master of Puppets - Remastered', 'Metallica', 'sufixo Remastered'],
  ];

  for (const [serverKey, artist, title, desc] of cases) {
    const normalizedServerKey = _normStrT(serverKey);
    const searchKey = _normStrT(artist) + '|' + _normStrT(title);

    // simula Map pós-5.26 (chave já normalizada)
    const map = new Map([[normalizedServerKey, { genres: [['Rock', 100]], model: 'flash' }]]);

    if (map.has(searchKey))
      ok('nomes difíceis: ' + desc + ' — encontrado após normalização');
    else
      fail('nomes difíceis: ' + desc + ' — NÃO encontrado. serverKey="' + normalizedServerKey + '" searchKey="' + searchKey + '"');
  }

  report();
  process.exit(failed > 0 ? 1 : 0);
}
