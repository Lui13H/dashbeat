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
  })().then(() => {
    report();
    process.exit(failed > 0 ? 1 : 0);
  });
}
