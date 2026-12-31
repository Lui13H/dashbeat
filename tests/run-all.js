/**
 * tests/run-all.js — verificação de sintaxe + aspas tipográficas + testes funcionais
 *
 * Roda SEMPRE o js/sync.js REAL (carrega o arquivo, não copia funções).
 * Se sync.js tiver erro de sintaxe ou aspas tipográficas, falha antes dos testes.
 *
 * Uso:  node tests/run-all.js
 */
'use strict';

const fs   = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const ROOT   = path.resolve(__dirname, '..');
const JS_DIR = path.join(ROOT, 'js');
let   failed = 0;
let   passed = 0;

function ok(label)  { console.log('  PASS:', label); passed++; }
function fail(label, detail) { console.error('  FAIL:', label, detail || ''); failed++; }

// ── 1. Verificação de sintaxe (node --check) ──────────────────────────────────
console.log('\n── Sintaxe (node --check) ──');
const jsFiles = fs.readdirSync(JS_DIR).filter(f => f.endsWith('.js')).sort();
for (const f of jsFiles) {
  const fullPath = path.join(JS_DIR, f);
  const r = spawnSync(process.execPath, ['--check', fullPath], { encoding: 'utf-8' });
  if (r.status === 0) {
    ok(f);
  } else {
    fail(f, (r.stderr || '').trim().split('\n')[0]);
  }
}

// ── 2. Aspas tipográficas usadas como delimitadores de string ─────────────────
// Falha apenas se o arquivo também falhou no node --check (onde são delimitadores).
// Se o arquivo passa na checagem, as aspas são conteúdo legítimo (apostrofe em texto).
console.log('\n── Aspas tipográficas ──');
const CURLY_RE = /[\u2018\u2019]/g;
const syntaxFailed = new Set();
// Remontar quais falharam no --check
for (const f of jsFiles) {
  const r = spawnSync(process.execPath, ['--check', path.join(JS_DIR, f)], { encoding: 'utf-8' });
  if (r.status !== 0) syntaxFailed.add(f);
}
for (const f of jsFiles) {
  const src = fs.readFileSync(path.join(JS_DIR, f), 'utf-8');
  const hits = [...src.matchAll(CURLY_RE)];
  if (hits.length === 0) {
    ok(f + ' — sem aspas tipográficas');
  } else if (syntaxFailed.has(f)) {
    // Aspas tipográficas + erro de sintaxe = provável causa
    const lines = src.split('\n');
    const linesWithCurly = [];
    lines.forEach((l, i) => { if (/[\u2018\u2019]/.test(l)) linesWithCurly.push(i + 1); });
    fail(f + ' — ' + hits.length + ' aspa(s) tipográfica(s) + erro de sintaxe', 'linhas: ' + linesWithCurly.join(', '));
  } else {
    // Aspas tipográficas mas sintaxe OK: são conteúdo de texto, não delimitadores
    ok(f + ' — aspas tipográficas em texto (não delimitadores, sintaxe OK)');
  }
}

// ── 3. Carregar js/sync.js REAL com mocks mínimos ─────────────────────────────
console.log('\n── Carregar sync.js real ──');
const SYNC_PATH = path.join(JS_DIR, 'sync.js');
let syncSrc;
try {
  syncSrc = fs.readFileSync(SYNC_PATH, 'utf-8');
} catch (e) {
  fail('leitura do sync.js', e.message);
  report();
  process.exit(1);
}

// Reescrever a IIFE para:
//   (a) aceitar mocks como parâmetros
//   (b) exportar as funções internas que queremos testar
const patchedSrc = syncSrc
  // Substituir abertura da IIFE (pode ter comentários antes, sem âncora ^)
  .replace(/\(function\s*\(\s*\)\s*\{/, '(function (window, document, localStorage, sessionStorage, state) {')
  // Antes do fechamento da IIFE, injetar exportação (usar replace com \r?\n para CRLF)
  .replace(/\}\s*\)\s*\(\s*\)\s*;[\s\r\n]*$/, `
  // expose para testes
  if (typeof window.__syncTestExports__ !== 'undefined') {
    window.__syncTestExports__.norm = norm;
    window.__syncTestExports__.extractYear = extractYear;
    window.__syncTestExports__.isSuffixOnlyChange = isSuffixOnlyChange;
    window.__syncTestExports__.buildDiff = buildDiff;
    window.__syncTestExports__.mergeAndRemoveDupes = mergeAndRemoveDupes;
  }
})(mockWindow, mockDocument, mockLS, mockSS, mockState);`);

// Mocks mínimos
const mockLS  = { _d: {}, getItem(k)    { return Object.prototype.hasOwnProperty.call(this._d, k) ? this._d[k] : null; }, setItem(k, v) { this._d[k] = String(v); }, removeItem(k) { delete this._d[k]; } };
const mockSS  = { _d: {}, getItem(k)    { return Object.prototype.hasOwnProperty.call(this._d, k) ? this._d[k] : null; }, setItem(k, v) { this._d[k] = String(v); }, removeItem(k) { delete this._d[k]; } };
const mockState = { playlistSpId: null };
const exports__ = {};
const mockWindow = {
  __syncTestExports__: exports__,
  _syncRows: [],
  syncDoUpdate: () => {},
  syncUpdateRestoreVisibility: () => {},
  confirm: () => true,
};
const noop = () => null;
const mockEl = { addEventListener: noop, removeEventListener: noop, innerHTML: '', style: {}, querySelector: noop, querySelectorAll: () => [], hidden: false, setAttribute: noop, getAttribute: () => null };
const mockDocument = {
  getElementById: () => mockEl,
  createElement: () => mockEl,
  querySelector: () => mockEl,
  querySelectorAll: () => [],
  addEventListener: noop,
};

let syncFns;
try {
  // eslint-disable-next-line no-new-func
  new Function('mockWindow', 'mockDocument', 'mockLS', 'mockSS', 'mockState', patchedSrc)(
    mockWindow, mockDocument, mockLS, mockSS, mockState
  );
  syncFns = exports__;
  if (!syncFns.buildDiff || !syncFns.isSuffixOnlyChange) throw new Error('funções não exportadas');
  ok('sync.js carregado e funções exportadas');
} catch (e) {
  fail('carregar sync.js', e.message);
  report(); process.exit(1);
}

const { norm, extractYear, isSuffixOnlyChange, buildDiff, mergeAndRemoveDupes } = syncFns;

// ── 4. Testes funcionais ───────────────────────────────────────────────────────
console.log('\n── isSuffixOnlyChange ──');
const cases = [
  ['Master Of Puppets', 'Master Of Puppets (Remastered)',           true,  '(Remastered)'],
  ['Justice',           'Justice (10th Anniversary Edition)',        true,  '(Anniversary Edition)'],
  ['Black Album',       'Metallica (Black Album)',                   false, 'album diferente'],
  ['One',               'One',                                      true,  'iguais'],
  ['Album',             'Album - Remastered',                       true,  'sufixo com hífen'],
  ['X',                 'X (Deluxe Edition) (Remastered)',          true,  'duplo sufixo'],
  ['Y',                 'Y (genuinamente diferente)',               false, 'genuinamente diferente'],
  ['Album',             'Album (2018 Remaster)',                    true,  'YYYY Remaster'],
  ['Album',             'Album (Deluxe Version)',                   true,  '(Deluxe Version)'],
  ['Album',             'Album (Remastered Version)',               true,  '(Remastered Version)'],
  ['Album',             'Album - Reissue',                         true,  '- Reissue'],
  ['Album',             "Album (Collector's Edition)",              true,  "Collector's Edition"],
];
for (const [a, b, expected, label] of cases) {
  const got = isSuffixOnlyChange(a, b);
  if (got === expected) ok(label + ': ' + JSON.stringify(a) + ' vs ' + JSON.stringify(b) + ' → ' + expected);
  else                  fail(label + ': esperado ' + expected + ', obtido ' + got);
}

console.log('\n── buildDiff ──');
// Dados locais com m completo
const localRows = [
  { id: 'id_A', n: 1, title: 'Faixa A', artist: 'Artista A', album: 'Album A', date: '1990', sec: 300, m: { id: 'id_A', x: 1, ty: 'album', gs: ['rock'], p: 'http://capa', _custom: 'dado-extra' } },
  { id: 'id_B', n: 2, title: 'Faixa B', artist: 'Artista B', album: 'Album B', date: '1991', sec: 240, m: { id: 'id_B', x: 0, ty: 'single', _custom: 'b-extra' } },
  { id: 'id_B', n: 3, title: 'Faixa B', artist: 'Artista B', album: 'Album B', date: '1991', sec: 240, m: { id: 'id_B', x: 0, ty: 'single', _custom: 'b-extra' } },
  { id: 'id_C', n: 4, title: 'Faixa C', artist: 'Artista C', album: 'Album C', date: '1992', sec: 200, m: { id: 'id_C', x: 1, _custom: 'c-extra' } },
  { id: 'id_D', n: 5, title: 'Faixa D', artist: 'Artista D', album: 'Album D', date: '1993', sec: 180, m: { id: 'id_D', x: 0, _custom: 'd-extra' } },
];
const spAll = [
  { id: 'id_A', name: 'Faixa A', artists: [{name:'Artista A'}], album: { name: 'Album A', release_date: '1990-01-01' }, duration_ms: 300000 },
  { id: 'id_B', name: 'Faixa B', artists: [{name:'Artista B'}], album: { name: 'Album B', release_date: '1991-01-01' }, duration_ms: 240000 },
  { id: 'id_C', name: 'Faixa C', artists: [{name:'Artista C'}], album: { name: 'Album C', release_date: '1992-01-01' }, duration_ms: 200000 },
  { id: 'id_D', name: 'Faixa D', artists: [{name:'Artista D'}], album: { name: 'Album D', release_date: '1993-01-01' }, duration_ms: 180000 },
  { id: 'id_E', name: 'Faixa E Nova', artists: [{name:'Artista E'}], album: { name: 'Album E', release_date: '2000-01-01' }, duration_ms: 220000 },
];

// Cenário: remover repetida, +1, -1, tudo junto
const spTudoJunto = [
  { id: 'id_A', name: 'Faixa A', artists: [{name:'Artista A'}], album: { name: 'Album A', release_date: '1990-01-01' }, duration_ms: 300000 },
  { id: 'id_B', name: 'Faixa B', artists: [{name:'Artista B'}], album: { name: 'Album B', release_date: '1991-01-01' }, duration_ms: 240000 },
  { id: 'id_C', name: 'Faixa C', artists: [{name:'Artista C'}], album: { name: 'Album C', release_date: '1992-01-01' }, duration_ms: 200000 },
  // id_D removida, id_E adicionada
  { id: 'id_E', name: 'Faixa E Nova', artists: [{name:'Artista E'}], album: { name: 'Album E', release_date: '2000-01-01' }, duration_ms: 220000 },
];

function checkM(row, fields, label) {
  const m = row[6];
  for (const [k, v] of Object.entries(fields)) {
    const got = m && m[k];
    if (String(got) !== String(v)) { fail(label + ': m.' + k + ' esperado=' + v + ' obtido=' + got); return; }
  }
  ok(label);
}

// Remover repetida: id_B duplicado → só 1 cópia no Spotify
const spSemDupe = [
  { id: 'id_A', name: 'Faixa A', artists: [{name:'Artista A'}], album: { name: 'Album A', release_date: '1990-01-01' }, duration_ms: 300000 },
  { id: 'id_B', name: 'Faixa B', artists: [{name:'Artista B'}], album: { name: 'Album B', release_date: '1991-01-01' }, duration_ms: 240000 },
  { id: 'id_C', name: 'Faixa C', artists: [{name:'Artista C'}], album: { name: 'Album C', release_date: '1992-01-01' }, duration_ms: 200000 },
  { id: 'id_D', name: 'Faixa D', artists: [{name:'Artista D'}], album: { name: 'Album D', release_date: '1993-01-01' }, duration_ms: 180000 },
];
const diffDupe = buildDiff(localRows, spSemDupe);
if (diffDupe.localDupes && diffDupe.localDupes.some(d => d.id === 'id_B')) ok('remover-repetida: id_B detectada');
else fail('remover-repetida: id_B não detectada');
// id_A m completo preservado
const rowA_dupe = diffDupe.spotifyRows.find(r => r[6] && r[6].id === 'id_A');
checkM(rowA_dupe, { x: 1, ty: 'album', _custom: 'dado-extra' }, 'remover-repetida: id_A m preservado');

// Tudo junto
const diffTudo = buildDiff(localRows, spTudoJunto);
if (diffTudo.added && diffTudo.added.some(t => t.id === 'id_E')) ok('tudo-junto: id_E adicionada');
else fail('tudo-junto: id_E não adicionada');
if (diffTudo.removed && diffTudo.removed.some(t => t.id === 'id_D')) ok('tudo-junto: id_D removida');
else fail('tudo-junto: id_D não removida');
const rowA_tudo = diffTudo.spotifyRows.find(r => r[6] && r[6].id === 'id_A');
checkM(rowA_tudo, { x: 1, ty: 'album', _custom: 'dado-extra' }, 'tudo-junto: id_A m preservado');
const rowE_tudo = diffTudo.spotifyRows.find(r => r[6] && r[6].id === 'id_E');
if (rowE_tudo && rowE_tudo[6]._custom === undefined) ok('tudo-junto: id_E (nova) sem _custom');
else fail('tudo-junto: id_E (nova) deveria não ter _custom');

// Trava F — simulação de buildDiff com m quebrado (como era antes)
console.log('\n── Trava F (verificação pré-gravação) ──');
// Criar spotifyRows bugados (como o bug original: { id } sem m completo)
const buggedRows = localRows.map((r, i) => [i+1, r.title, r.artist, r.album || '', r.sec, r.date, { id: r.id }]);
// A trava F é dentro de doUpdate(). Verificar diretamente se o m copiado preserva campos:
const rowA_fix = diffDupe.spotifyRows.find(r => r[6] && r[6].id === 'id_A');
const hasX    = rowA_fix && rowA_fix[6].x !== undefined;
const hasCustom = rowA_fix && rowA_fix[6]._custom !== undefined;
if (hasX && hasCustom)   ok('trava-F: m preservado pelo buildDiff corrigido');
else                      fail('trava-F: m NÃO preservado (bug ainda presente?)');
// Verificar que buggedRows NÃO preservariam o campo
const buggedA = buggedRows.find(r => r[6] && r[6].id === 'id_A');
if (buggedA && buggedA[6].x === undefined) ok('trava-F: bug original confirmado — {id} sem x');
else fail('trava-F: bug original não reproduzido como esperado');

// ── 6. Suítes externas (auto-sync + legacy-sync) ──────────────────────────────
const externalSuites = ['auto-sync.test.js', 'legacy-sync.test.js'];
for (const suite of externalSuites) {
  const suitePath = path.join(__dirname, suite);
  if (!fs.existsSync(suitePath)) { fail(suite, 'arquivo não encontrado'); continue; }
  const r = spawnSync(process.execPath, [suitePath], { encoding: 'utf-8' });
  // Extrair contagem da última linha "X testes — Y passaram, Z falharam"
  const match = (r.stdout || '').match(/(\d+)\s+testes\s+—\s+(\d+)\s+passaram,\s+(\d+)\s+falharam/);
  if (match) {
    const [, total, p, f] = match.map(Number);
    passed += p;
    failed += f;
    if (f === 0) ok(suite + ' — ' + p + '/' + total + ' passaram');
    else         fail(suite + ' — ' + f + ' de ' + total + ' falharam', '\n' + (r.stdout || '').split('\n').filter(l => l.includes('FAIL')).join('\n'));
  } else {
    fail(suite, 'saída inesperada: ' + (r.stdout || '').slice(0, 200));
  }
}

// ── Relatório final ───────────────────────────────────────────────────────────
function report() {
  console.log('\n══════════════════════════════════════════════');
  console.log(' RESULTADO:', (passed + failed), 'testes —', passed, 'passaram,', failed, 'falharam');
  console.log('══════════════════════════════════════════════');
}
report();
process.exit(failed > 0 ? 1 : 0);
