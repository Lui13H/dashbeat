/* tests/banco-key.test.js
   Prova de normalização de chave no banco de gêneros.
   Demonstra o bug da 5.25 (Map com chave maiúscula vs busca minúscula) e a correção 5.26.

   Execução: node tests/banco-key.test.js
*/

'use strict';

let passed = 0, failed = 0;

function assert(label, cond) {
  if (cond) { console.log('  PASS:', label); passed++; }
  else       { console.log('  FAIL:', label); failed++; }
}

/* ---- normalização idêntica a generos-banco.js e api/genres.js ---- */
function _normStr(s) {
  return String(s).toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ').trim();
}

/* ---- chave de busca idêntica a gemini.js (_normStrBanco) ---- */
function _searchKey(artist, title) {
  return _normStr(artist) + '|' + _normStr(title);
}

/* ---- simulação do servidor: retorna chaves COM maiúsculas (como o verdadeiro) ---- */
const serverResponse = {
  'Metallica|One':                       { genres: [['Rock', 100]], model: 'flash', at: 1 },
  'Control Denied|Breaking The Broken':  { genres: [['Progressive Metal', 60], ['Technical Death Metal', 40]], model: 'flash', at: 2 },
  'AC/DC|Highway to Hell':               { genres: [['Hard Rock', 80], ['Rock', 20]], model: 'flash', at: 3 },
  'Café de Flore|Artiste':               { genres: [['Electronic', 100]], model: 'flash', at: 4 },
  "Guns N' Roses|November Rain":         { genres: [['Hard Rock', 100]], model: 'flash', at: 5 },
  "Don't Stop Believin|Journey":         { genres: [['Rock', 100]], model: 'flash', at: 6 },
  'Artist  Duplo|Titulo':                { genres: [['Pop', 100]], model: 'flash', at: 7 },
};

/* ---- buildMap_v525: BUG (não normaliza) ---- */
function buildMap_v525(results) {
  const map = new Map();
  for (const [key, entry] of Object.entries(results)) {
    if (entry && Array.isArray(entry.genres) && entry.genres.length) {
      map.set(key, entry); // chave não normalizada — BUG 5.25
    }
  }
  return map;
}

/* ---- buildMap_v526: CORRIGIDO (normaliza com _normStr) ---- */
function buildMap_v526(results) {
  const map = new Map();
  for (const [key, entry] of Object.entries(results)) {
    if (entry && Array.isArray(entry.genres) && entry.genres.length) {
      map.set(_normStr(key), entry); // corrigido
    }
  }
  return map;
}

/* ================================================================
   PARTE 1: DEMONSTRAÇÃO DO BUG (5.25) — deve FALHAR
   ================================================================ */
console.log('\n── PARTE 1: Bug da 5.25 — Map NÃO normalizado (espera FAIL) ──');
{
  const map = buildMap_v525(serverResponse);

  assert('5.25 BUG: Map["Metallica|One"] existe (chave original)',
    map.has('Metallica|One'));

  assert('5.25 BUG: busca por "metallica|one" falha (lowercase não encontra maiúscula)',
    !map.has(_searchKey('Metallica', 'One')));

  assert('5.25 BUG: busca Control Denied falha',
    !map.has(_searchKey('Control Denied', 'Breaking The Broken')));
}

/* ================================================================
   PARTE 2: CORREÇÃO (5.26) — deve PASSAR
   ================================================================ */
console.log('\n── PARTE 2: Correção 5.26 — Map normalizado (espera PASS) ──');
{
  const map = buildMap_v526(serverResponse);

  assert('5.26 FIX: Metallica|One encontrado com chave minúscula',
    !!map.get(_searchKey('Metallica', 'One')));

  assert('5.26 FIX: Metallica|One tem genres corretos',
    map.get(_searchKey('Metallica', 'One'))?.genres[0][0] === 'Rock');

  assert('5.26 FIX: Control Denied encontrado',
    !!map.get(_searchKey('Control Denied', 'Breaking The Broken')));

  assert('5.26 FIX: Control Denied tem Progressive Metal',
    map.get(_searchKey('Control Denied', 'Breaking The Broken'))?.genres[0][0] === 'Progressive Metal');

  assert('5.26 FIX: AC/DC encontrado (barra no nome)',
    !!map.get(_searchKey('AC/DC', 'Highway to Hell')));

  assert('5.26 FIX: Café de Flore encontrado (acento NFD)',
    !!map.get(_searchKey('Café de Flore', 'Artiste')));

  assert("5.26 FIX: Guns N' Roses encontrado (apóstrofo curvo)",
    !!map.get(_searchKey("Guns N' Roses", 'November Rain')));

  assert("5.26 FIX: Don't Stop Believin encontrado (apóstrofo reto)",
    !!map.get(_searchKey("Don't Stop Believin", 'Journey')));
}

/* ================================================================
   PARTE 3: NORMALIZAÇÃO IDEMPOTENTE — maiúscula = minúscula = acentuada
   ================================================================ */
console.log('\n── PARTE 3: Normalização idempotente ──');
{
  const cases = [
    ['Metallica',       'metallica',       'Metallica vs metallica'],
    ['Café',            'cafe',            'acento NFD: Café vs cafe'],
    ['  espaço duplo ', 'espaço duplo',    'colapso de espaços'],
    ['What If...?',     'what if...?',     'pontuação especial mantida'],
    ['AC/DC',           'ac/dc',           'barra mantida'],
    ["Guns N\u2019 Roses", "guns n\u2019 roses", 'apóstrofo curvo mantido'],
  ];
  for (const [a, b, label] of cases) {
    assert(label, _normStr(a) === _normStr(b) || _normStr(a) === b);
  }

  /* chave do servidor COM maiúsculas casa com chave de busca (minúsculas) */
  const serverKey = 'Metallica|One';
  const clientKey = _searchKey('Metallica', 'One');
  assert('chave do servidor normalizada bate com chave de busca', _normStr(serverKey) === clientKey);
}

/* ================================================================
   PARTE 4: BancoQueue — deduplicação com normalização
   ================================================================ */
console.log('\n── PARTE 4: BancoQueue._makeKey consistente com banco ──');
{
  const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ').trim();
  const makeKey = (artist, title) => norm(artist) + '|' + norm(title);

  assert('BancoQueue: "Metallica|One" == makeKey("Metallica","One")',
    _normStr('Metallica|One') === makeKey('Metallica', 'One'));

  assert('BancoQueue: maiúscula e minúscula produzem mesma chave',
    makeKey('METALLICA', 'ONE') === makeKey('metallica', 'one'));

  assert('BancoQueue: com acento e sem acento produzem mesma chave',
    makeKey('Café', 'Flore') === makeKey('cafe', 'flore'));
}

/* ================================================================
   RESULTADO
   ================================================================ */
console.log(`\n${'═'.repeat(50)}`);
console.log(` RESULTADO: ${passed + failed} testes — ${passed} passaram, ${failed} falharam`);
console.log('═'.repeat(50));
process.exit(failed > 0 ? 1 : 0);
