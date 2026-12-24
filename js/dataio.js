/* dataio.js — exportar e importar dados pessoais do Dashbeat
 * Inclui: gêneros (todas as fontes), favoritos, etiquetas, tiers, tema, ajustes.
 * NUNCA inclui: playlist principal, tokens Spotify, chave Gemini, credenciais.
 */
(function () {
  'use strict';

  /* ── chaves incluídas ── */
  var KEYS = {
    genres_spotify:  'catalogo-musical:genres',
    genres_apple:    'catalogo-musical:genres-apple',
    genres_mb:       'catalogo-musical:genres-mb',
    genres_tadb:     'catalogo-musical:genres-tadb',
    genres_deezer:   'catalogo-musical:genres-deezer',
    genres_gemini:   'catalogo-musical:gemini-genres',
    tags:            'catalogo-musical:tags',
    tiers_musicas:   'catalogo-musical:tiers-musicas',
    tiers_albuns:    'catalogo-musical:tiers-albuns',
    tiers_bandas:    'catalogo-musical:tiers-bandas',
    theme:           'catalogo-musical:theme-hue',
    aliases:         'catalogo-musical:artist-alias',
    albumMerges:     'catalogo-musical:album-merges',
  };

  /* ── utilidades ── */
  function esc(s) {
    return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }

  function readKey(k) {
    try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch(e) { return null; }
  }

  function writeKey(k, val) {
    try { if (val == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(val)); return true; } catch(e) { return false; }
  }

  function showToast(msg) {
    if (typeof window.toast === 'function') window.toast(msg);
    else console.info('[dataio]', msg);
  }

  /* ── construção do objeto de exportação ── */
  function buildExportObj() {
    var genresSp  = readKey(KEYS.genres_spotify)  || {};
    var genresApl = readKey(KEYS.genres_apple)     || {};
    var genresMb  = readKey(KEYS.genres_mb)        || {};
    var genresDb  = readKey(KEYS.genres_tadb)      || {};
    var genresDz  = readKey(KEYS.genres_deezer)    || {};
    var genresGem = readKey(KEYS.genres_gemini)    || {};
    var tags      = readKey(KEYS.tags)             || {musicas:{},bandas:{},albuns:{},generos:{}};
    var tiersM    = readKey(KEYS.tiers_musicas);
    var tiersA    = readKey(KEYS.tiers_albuns);
    var tiersB    = readKey(KEYS.tiers_bandas);
    var themeRaw  = localStorage.getItem(KEYS.theme);
    var aliases   = readKey(KEYS.aliases)          || {};
    var alMerges  = readKey(KEYS.albumMerges)      || {};

    var obj = {
      v: 1,
      ts: new Date().toISOString(),
      genres: {
        spotify: genresSp,
        apple:   genresApl,
        mb:      genresMb,
        tadb:    genresDb,
        deezer:  genresDz,
        gemini:  genresGem,
      },
      tags: tags,
    };
    if (tiersM || tiersA || tiersB) {
      obj.tiers = {};
      if (tiersM) obj.tiers.musicas = tiersM;
      if (tiersA) obj.tiers.albuns  = tiersA;
      if (tiersB) obj.tiers.bandas  = tiersB;
    }
    if (themeRaw) obj.theme = +themeRaw;
    if (Object.keys(aliases).length)  obj.aliases    = aliases;
    if (Object.keys(alMerges).length) obj.albumMerges = alMerges;
    return obj;
  }

  /* ── estatísticas para exibição ── */
  function stats(obj) {
    var s = {
      genreArtists: 0,
      genreTracks:  0,
      favMusicas:   0, favBandas: 0, favAlbuns: 0,
      taggedMusicas: 0, taggedBandas: 0,
      tierItems:    0,
      hasTheme:     !!obj.theme,
      hasAliases:   !!(obj.aliases && Object.keys(obj.aliases).length),
    };
    if (obj.genres) {
      var seen = new Set();
      for (var src in obj.genres) {
        if (src === 'gemini') continue;
        var g = obj.genres[src];
        if (g && typeof g === 'object') for (var k in g) seen.add(k);
      }
      s.genreArtists = seen.size;
      if (obj.genres.gemini && typeof obj.genres.gemini === 'object') {
        s.genreTracks = Object.keys(obj.genres.gemini).length;
      }
    }
    if (obj.tags) {
      for (var id in (obj.tags.musicas || {})) {
        var m = obj.tags.musicas[id];
        if (m && m.f) s.favMusicas++;
        if (m && m.t && m.t.length) s.taggedMusicas++;
      }
      for (var b in (obj.tags.bandas || {})) {
        var bd = obj.tags.bandas[b];
        if (bd && bd.f) s.favBandas++;
        if (bd && bd.t && bd.t.length) s.taggedBandas++;
      }
      for (var a in (obj.tags.albuns || {})) {
        var al = obj.tags.albuns[a];
        if (al && al.f) s.favAlbuns++;
      }
    }
    if (obj.tiers) {
      for (var mode in obj.tiers) {
        var tArr = obj.tiers[mode];
        if (Array.isArray(tArr)) tArr.forEach(function(tier){ if (Array.isArray(tier.items)) s.tierItems += tier.items.length; });
      }
    }
    return s;
  }

  function statsLines(s) {
    var lines = [];
    if (s.genreTracks)    lines.push(s.genreTracks   + (s.genreTracks  !== 1 ? ' músicas com gênero detalhado (IA)' : ' música com gênero detalhado (IA)'));
    if (s.genreArtists)   lines.push(s.genreArtists  + ' artista' + (s.genreArtists !== 1 ? 's' : '') + ' com gênero');
    if (s.favMusicas)     lines.push(s.favMusicas    + ' música'  + (s.favMusicas  !== 1 ? 's' : '') + ' favorita' + (s.favMusicas !== 1 ? 's' : ''));
    if (s.favBandas)      lines.push(s.favBandas     + ' banda'   + (s.favBandas   !== 1 ? 's' : '') + ' favorita' + (s.favBandas  !== 1 ? 's' : ''));
    if (s.favAlbuns)      lines.push(s.favAlbuns     + ' álbum'   + (s.favAlbuns   !== 1 ? 'ns' : '') + ' favorito' + (s.favAlbuns  !== 1 ? 's' : ''));
    if (s.taggedMusicas)  lines.push(s.taggedMusicas + ' música'  + (s.taggedMusicas !== 1 ? 's' : '') + ' com etiqueta');
    if (s.taggedBandas)   lines.push(s.taggedBandas  + ' banda'   + (s.taggedBandas  !== 1 ? 's' : '') + ' com etiqueta');
    if (s.tierItems)      lines.push(s.tierItems     + (s.tierItems !== 1 ? ' itens' : ' item') + ' em tiers');
    if (s.hasTheme)       lines.push('cor do site personalizada');
    if (s.hasAliases)     lines.push('ajustes de artistas (apelidos)');
    return lines;
  }

  /* ── download de arquivo ── */
  function downloadJson(obj) {
    var json = JSON.stringify(obj, null, 2);
    var blob = new Blob([json], {type:'application/json'});
    var url  = URL.createObjectURL(blob);
    var a    = document.createElement('a');
    a.href     = url;
    a.download = 'dashbeat-dados-' + new Date().toISOString().slice(0,10) + '.json';
    document.body.appendChild(a);
    a.click();
    setTimeout(function(){ URL.revokeObjectURL(url); document.body.removeChild(a); }, 1000);
  }

  /* ── modal de exportação ── */
  window.openExportDataModal = function () {
    if (typeof window.openModal !== 'function') { showToast('openModal não disponível.'); return; }
    var obj = buildExportObj();
    var s   = stats(obj);
    var lines = statsLines(s);

    var bodyHtml = '<p style="margin:0 0 14px;color:var(--ink-2);font-size:var(--fs-sm)">O arquivo incluirá:</p>';
    if (lines.length) {
      bodyHtml += '<ul style="margin:0 0 14px;padding-left:18px;display:flex;flex-direction:column;gap:4px">';
      lines.forEach(function(l) {
        bodyHtml += '<li style="font-size:var(--fs-sm);color:var(--ink-2)">' + esc(l) + '</li>';
      });
      bodyHtml += '</ul>';
    } else {
      bodyHtml += '<p style="color:var(--ink-3);font-size:var(--fs-sm)">Nenhum dado pessoal encontrado neste navegador.</p>';
    }
    bodyHtml += '<p style="margin:0;font-size:var(--fs-xs);color:var(--ink-3)">Não inclui playlist, tokens do Spotify, chave Gemini nem outros dados sensíveis.</p>';

    var foot = document.createElement('div');
    foot.style.cssText = 'display:flex;justify-content:flex-end;gap:8px';
    var btnCancel = document.createElement('button');
    btnCancel.textContent = 'Cancelar';
    btnCancel.style.cssText = 'border:1px solid var(--line-2);cursor:pointer;font:600 var(--fs-sm) var(--body);border-radius:8px;padding:8px 14px;background:none;color:var(--ink-3)';
    var btnDl = document.createElement('button');
    btnDl.textContent = lines.length ? 'Baixar arquivo' : 'Fechar';
    btnDl.style.cssText = 'border:0;cursor:pointer;font:600 var(--fs-sm) var(--body);border-radius:8px;padding:8px 16px;background:var(--accent-fill);color:#fff';
    foot.appendChild(btnCancel); foot.appendChild(btnDl);

    var md = window.openModal({ title: 'Exportar meus dados', body: bodyHtml, foot: foot, size: 'sm' });
    btnCancel.addEventListener('click', function(){ md.close(); });
    btnDl.addEventListener('click', function(){
      if (!lines.length) { md.close(); return; }
      downloadJson(obj);
      md.close();
      showToast('Arquivo baixado ✓');
    });
  };

  /* ── backup antes de importar ── */
  var _importBackup = null;
  var _undoTimer   = null;

  function makeBackup() {
    _importBackup = {};
    for (var field in KEYS) {
      _importBackup[field] = localStorage.getItem(KEYS[field]);
    }
  }

  function restoreBackup() {
    if (!_importBackup) { showToast('Nenhum backup disponível.'); return; }
    for (var field in KEYS) {
      var val = _importBackup[field];
      try {
        if (val == null) localStorage.removeItem(KEYS[field]);
        else localStorage.setItem(KEYS[field], val);
      } catch(e) {}
    }
    _importBackup = null;
    showToast('Importação desfeita — dados restaurados.');
    if (typeof window.render === 'function') setTimeout(window.render, 100);
  }

  function showUndoToast() {
    if (_undoTimer) clearTimeout(_undoTimer);
    var el = document.getElementById('dataio-undo-bar');
    if (el) el.remove();
    var bar = document.createElement('div');
    bar.id = 'dataio-undo-bar';
    bar.style.cssText = 'position:fixed;bottom:80px;left:50%;transform:translateX(-50%);z-index:9999;background:var(--surface-2);border:1px solid var(--line-2);border-radius:12px;padding:10px 16px;display:flex;align-items:center;gap:14px;font:500 var(--fs-sm) var(--body);color:var(--ink-2);box-shadow:0 8px 24px rgba(0,0,0,.5)';
    var txt  = document.createElement('span');
    txt.textContent = 'Dados importados.';
    var btnU = document.createElement('button');
    btnU.textContent = 'Desfazer (60s)';
    btnU.style.cssText = 'border:0;background:none;color:var(--accent-text);font:600 var(--fs-sm) var(--body);cursor:pointer;padding:0';
    bar.appendChild(txt); bar.appendChild(btnU);
    document.body.appendChild(bar);

    var secs = 60;
    var interval = setInterval(function() {
      secs--;
      btnU.textContent = 'Desfazer (' + secs + 's)';
      if (secs <= 0) { clearInterval(interval); bar.remove(); }
    }, 1000);

    btnU.addEventListener('click', function() {
      clearInterval(interval); bar.remove();
      restoreBackup();
    });

    _undoTimer = setTimeout(function(){ bar.remove(); }, 61000);
  }

  /* ── validação do arquivo importado ── */
  function validate(obj) {
    if (!obj || typeof obj !== 'object') return 'Arquivo inválido.';
    if (obj.v !== 1) return 'Versão de arquivo não suportada (esperado v=1).';
    return null;
  }

  /* ── aplicar importação ── */
  function applyImport(obj, opts) {
    makeBackup();

    if (opts.genres && obj.genres) {
      var srcs = { spotify: KEYS.genres_spotify, apple: KEYS.genres_apple, mb: KEYS.genres_mb, tadb: KEYS.genres_tadb, deezer: KEYS.genres_deezer };
      for (var src in srcs) {
        if (!obj.genres[src] || typeof obj.genres[src] !== 'object') continue;
        var cur = readKey(srcs[src]) || {};
        var inc = obj.genres[src];
        for (var k in inc) cur[k] = inc[k];
        writeKey(srcs[src], cur);
      }
      /* gênero detalhado por música (IA): não sobrescreve entrada local já existente */
      if (obj.genres.gemini && typeof obj.genres.gemini === 'object') {
        var curGem = readKey(KEYS.genres_gemini) || {};
        var incGem = obj.genres.gemini;
        for (var gk in incGem) { if (!curGem[gk]) curGem[gk] = incGem[gk]; }
        writeKey(KEYS.genres_gemini, curGem);
      }
    }

    if (opts.tags && obj.tags && typeof obj.tags === 'object') {
      var curTags = readKey(KEYS.tags) || {musicas:{},bandas:{},albuns:{},generos:{}};
      var sections = ['musicas','bandas','albuns','generos'];
      sections.forEach(function(sec) {
        var src = obj.tags[sec]; if (!src || typeof src !== 'object') return;
        if (!curTags[sec]) curTags[sec] = {};
        for (var id in src) {
          if (!curTags[sec][id]) curTags[sec][id] = {};
          var srcE = src[id]; var dstE = curTags[sec][id];
          if (srcE.f) dstE.f = srcE.f;
          if (Array.isArray(srcE.t)) {
            if (!dstE.t) dstE.t = [];
            srcE.t.forEach(function(tag) { if (!dstE.t.includes(tag)) dstE.t.push(tag); });
          }
        }
      });
      writeKey(KEYS.tags, curTags);
    }

    if (opts.tiers && obj.tiers) {
      var tierKeys = { musicas: KEYS.tiers_musicas, albuns: KEYS.tiers_albuns, bandas: KEYS.tiers_bandas };
      for (var mode in tierKeys) {
        if (Array.isArray(obj.tiers[mode])) writeKey(tierKeys[mode], obj.tiers[mode]);
      }
    }

    if (opts.theme && obj.theme) {
      try { localStorage.setItem(KEYS.theme, String(obj.theme)); } catch(e) {}
    }

    if (opts.ajustes) {
      if (obj.aliases && typeof obj.aliases === 'object') {
        var curAl = readKey(KEYS.aliases) || {};
        for (var ak in obj.aliases) curAl[ak] = obj.aliases[ak];
        writeKey(KEYS.aliases, curAl);
      }
      if (obj.albumMerges && typeof obj.albumMerges === 'object') {
        var curMg = readKey(KEYS.albumMerges) || {};
        for (var mk in obj.albumMerges) curMg[mk] = obj.albumMerges[mk];
        writeKey(KEYS.albumMerges, curMg);
      }
    }

    if (typeof window.render === 'function') setTimeout(window.render, 150);
    showUndoToast();
  }

  /* ── modal de confirmação de importação ── */
  function showImportConfirmModal(obj) {
    if (typeof window.openModal !== 'function') { showToast('openModal não disponível.'); return; }
    var s = stats(obj);
    var lines = statsLines(s);

    var bodyEl = document.createElement('div');

    var intro = document.createElement('p');
    intro.style.cssText = 'margin:0 0 12px;color:var(--ink-2);font-size:var(--fs-sm)';
    intro.textContent = 'O arquivo contém:';
    bodyEl.appendChild(intro);

    if (lines.length) {
      var ul = document.createElement('ul');
      ul.style.cssText = 'margin:0 0 16px;padding-left:18px;display:flex;flex-direction:column;gap:4px';
      lines.forEach(function(l) {
        var li = document.createElement('li');
        li.style.cssText = 'font-size:var(--fs-sm);color:var(--ink-2)';
        li.textContent = l;
        ul.appendChild(li);
      });
      bodyEl.appendChild(ul);
    }

    var optsTitle = document.createElement('p');
    optsTitle.style.cssText = 'margin:0 0 8px;font:600 var(--fs-sm) var(--body);color:var(--ink)';
    optsTitle.textContent = 'O que trazer:';
    bodyEl.appendChild(optsTitle);

    function mkCheck(id, label, hasData) {
      var wrap = document.createElement('label');
      wrap.style.cssText = 'display:flex;align-items:center;gap:10px;padding:6px 0;cursor:pointer' + (hasData ? '' : ';opacity:.4;cursor:default');
      var chk = document.createElement('input');
      chk.type = 'checkbox'; chk.id = id; chk.checked = hasData; chk.disabled = !hasData;
      chk.style.cssText = 'accent-color:var(--accent-fill);width:16px;height:16px';
      var lbl = document.createElement('span');
      lbl.style.cssText = 'font-size:var(--fs-sm);color:var(--ink-2)';
      lbl.textContent = label;
      wrap.appendChild(chk); wrap.appendChild(lbl);
      return wrap;
    }

    var hasGenres = !!(obj.genres && (s.genreArtists > 0 || s.genreTracks > 0));
    var hasTags   = !!(obj.tags && (s.favMusicas + s.favBandas + s.favAlbuns + s.taggedMusicas + s.taggedBandas > 0));
    var hasTiers  = !!(obj.tiers && s.tierItems > 0);
    var hasTheme  = !!obj.theme;
    var hasAjust  = !!(obj.aliases && Object.keys(obj.aliases).length) || !!(obj.albumMerges && Object.keys(obj.albumMerges).length);

    var chkGenres = mkCheck('dio-chk-genres', 'Gêneros',   hasGenres);
    var chkTags   = mkCheck('dio-chk-tags',   'Favoritos e etiquetas', hasTags);
    var chkTiers  = mkCheck('dio-chk-tiers',  'Tiers',     hasTiers);
    var chkTheme  = mkCheck('dio-chk-theme',  'Cor do site', hasTheme);
    var chkAjust  = mkCheck('dio-chk-ajust',  'Ajustes (apelidos de artistas, fusões de álbum)', hasAjust);

    bodyEl.appendChild(chkGenres); bodyEl.appendChild(chkTags); bodyEl.appendChild(chkTiers);
    bodyEl.appendChild(chkTheme);  bodyEl.appendChild(chkAjust);

    var note = document.createElement('p');
    note.style.cssText = 'margin:12px 0 0;font-size:var(--fs-xs);color:var(--ink-3)';
    note.textContent = 'Os dados existentes são preservados e complementados (não apagados). Uma cópia de segurança é feita automaticamente antes de qualquer alteração.';
    bodyEl.appendChild(note);

    var foot = document.createElement('div');
    foot.style.cssText = 'display:flex;justify-content:flex-end;gap:8px';
    var btnCancel = document.createElement('button');
    btnCancel.textContent = 'Cancelar';
    btnCancel.style.cssText = 'border:1px solid var(--line-2);cursor:pointer;font:600 var(--fs-sm) var(--body);border-radius:8px;padding:8px 14px;background:none;color:var(--ink-3)';
    var btnOk = document.createElement('button');
    btnOk.textContent = 'Importar';
    btnOk.style.cssText = 'border:0;cursor:pointer;font:600 var(--fs-sm) var(--body);border-radius:8px;padding:8px 16px;background:var(--accent-fill);color:#fff';
    foot.appendChild(btnCancel); foot.appendChild(btnOk);

    var md = window.openModal({ title: 'Importar dados', body: bodyEl, foot: foot, size: 'sm' });
    btnCancel.addEventListener('click', function(){ md.close(); });
    btnOk.addEventListener('click', function(){
      var opts = {
        genres: md.m.querySelector('#dio-chk-genres') ? md.m.querySelector('#dio-chk-genres').checked : false,
        tags:   md.m.querySelector('#dio-chk-tags')   ? md.m.querySelector('#dio-chk-tags').checked   : false,
        tiers:  md.m.querySelector('#dio-chk-tiers')  ? md.m.querySelector('#dio-chk-tiers').checked  : false,
        theme:  md.m.querySelector('#dio-chk-theme')  ? md.m.querySelector('#dio-chk-theme').checked  : false,
        ajustes:md.m.querySelector('#dio-chk-ajust')  ? md.m.querySelector('#dio-chk-ajust').checked  : false,
      };
      if (!opts.genres && !opts.tags && !opts.tiers && !opts.theme && !opts.ajustes) {
        showToast('Nada selecionado para importar.');
        return;
      }
      md.close();
      applyImport(obj, opts);
    });
  }

  /* ── modal de importação (picker de arquivo) ── */
  window.openImportDataModal = function () {
    if (typeof window.openModal !== 'function') { showToast('openModal não disponível.'); return; }

    var bodyEl = document.createElement('div');

    var intro = document.createElement('p');
    intro.style.cssText = 'margin:0 0 14px;color:var(--ink-2);font-size:var(--fs-sm)';
    intro.textContent = 'Selecione um arquivo .json exportado pelo Dashbeat.';
    bodyEl.appendChild(intro);

    var label = document.createElement('label');
    label.style.cssText = 'display:inline-flex;align-items:center;gap:8px;padding:9px 14px;background:var(--surface-3);border:1px solid var(--line-2);border-radius:10px;cursor:pointer;font:600 var(--fs-sm) var(--body);color:var(--ink-2);transition:border-color .2s';
    label.textContent = '📂 Escolher arquivo';
    var input = document.createElement('input');
    input.type = 'file'; input.accept = '.json,application/json';
    input.style.cssText = 'position:absolute;opacity:0;width:0;height:0';
    label.appendChild(input);

    var status = document.createElement('p');
    status.style.cssText = 'margin:12px 0 0;font-size:var(--fs-sm);color:var(--ink-3);min-height:1.4em';
    status.textContent = '';

    bodyEl.appendChild(label);
    bodyEl.appendChild(status);

    var foot = document.createElement('div');
    foot.style.cssText = 'display:flex;justify-content:flex-end';
    var btnCancel = document.createElement('button');
    btnCancel.textContent = 'Cancelar';
    btnCancel.style.cssText = 'border:1px solid var(--line-2);cursor:pointer;font:600 var(--fs-sm) var(--body);border-radius:8px;padding:8px 14px;background:none;color:var(--ink-3)';
    foot.appendChild(btnCancel);

    var md = window.openModal({ title: 'Importar meus dados', body: bodyEl, foot: foot, size: 'sm' });
    btnCancel.addEventListener('click', function(){ md.close(); });

    input.addEventListener('change', function() {
      var file = input.files && input.files[0];
      if (!file) return;
      status.style.color = 'var(--ink-3)';
      status.textContent = 'Lendo…';
      var reader = new FileReader();
      reader.onload = function(ev) {
        var raw = ev.target.result;
        var obj;
        try { obj = JSON.parse(raw); } catch(e) { status.style.color = 'var(--accent-warn, #e17055)'; status.textContent = 'Arquivo inválido: não é um JSON válido.'; return; }
        var err = validate(obj);
        if (err) { status.style.color = 'var(--accent-warn, #e17055)'; status.textContent = err; return; }
        status.textContent = 'Arquivo válido.';
        md.close();
        setTimeout(function(){ showImportConfirmModal(obj); }, 80);
      };
      reader.onerror = function(){ status.style.color = 'var(--accent-warn, #e17055)'; status.textContent = 'Erro ao ler o arquivo.'; };
      reader.readAsText(file);
    });
  };

  /* ── inicializa botões no Ferramentas ── */
  document.addEventListener('DOMContentLoaded', function() {
    var _expIcon = '<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5V11M4.5 7.5 8 11l3.5-3.5M2.5 13.5h11" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>';
    var _impIcon = '<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 11V2.5M4.5 6 8 2.5 11.5 6M2.5 13.5h11" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>';

    var btnExp = document.getElementById('dt-data-export');
    var btnImp = document.getElementById('dt-data-import');

    if (btnExp) {
      btnExp.innerHTML = _expIcon + '<span>Exportar meus dados</span>';
      btnExp.addEventListener('click', function(){ window.openExportDataModal(); });
    }
    if (btnImp) {
      btnImp.innerHTML = _impIcon + '<span>Importar meus dados</span>';
      btnImp.addEventListener('click', function(){ window.openImportDataModal(); });
    }
  });

})();
