/* sync.js — detecta e gerencia playlist desatualizada
 * Contrato:
 *   window._syncRows     = [{id, n, title, artist, album, date}, ...]  (exposto por script.js após boot)
 *   window.spotifyUserToken()  = função async do script.js
 *   state.playlistSpId   = ID Spotify da playlist (global em script.js)
 *   window.openModal({title, body, foot, size})  = abre modal (script.js)
 *   window.toast(msg)    = exibe toast (script.js)
 *   window.syncDoUpdate(newRows)  = aplica atualização (implementado pelo coordenador em script.js,
 *                                   ou fallback simples neste arquivo caso não exista)
 */
(function () {
  'use strict';

  /* ── utilidades ── */

  function norm(s) {
    if (!s) return '';
    return String(s)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(msg) {
    if (typeof window.toast === 'function') window.toast(msg);
    else console.info('[sync]', msg);
  }

  /* ── banner ── */

  function getBannerMount() {
    // Insere o banner no topo do #painel, antes do primeiro filho
    const painel = document.getElementById('painel');
    if (!painel) return null;
    let mount = document.getElementById('sync-banner-mount');
    if (!mount) {
      mount = document.createElement('div');
      mount.id = 'sync-banner-mount';
      painel.insertBefore(mount, painel.firstChild);
    }
    return mount;
  }

  function removeBanner() {
    const mount = document.getElementById('sync-banner-mount');
    if (mount) mount.innerHTML = '';
  }

  function removeUndoBar() {
    const bar = document.getElementById('sync-undo-bar');
    if (bar) bar.remove();
  }

  function showBanner(diff) {
    const mount = getBannerMount();
    if (!mount) return;

    // Resumo: apenas entradas, saídas e duplicatas — sem mencionar mudanças de metadados
    const parts = [];
    if (diff.added.length) {
      parts.push(diff.added.length === 1
        ? '1 faixa entrou'
        : diff.added.length + ' faixas entraram');
    }
    if (diff.removed.length) {
      parts.push(diff.removed.length === 1
        ? '1 saiu'
        : diff.removed.length + ' saíram');
    }
    if (diff.dupes && diff.dupes.length) {
      parts.push(diff.dupes.length + ' duplicada' + (diff.dupes.length > 1 ? 's' : '') + ' no Spotify');
    }
    if (diff.localDupes && diff.localDupes.length) {
      parts.push(diff.localDupes.length + ' repetida' + (diff.localDupes.length > 1 ? 's' : '') + ' no painel');
    }
    const summary = parts.join(', ');

    mount.innerHTML = `
      <div class="sync-banner" id="sync-banner" role="alert">
        <span class="sync-banner-icon" aria-hidden="true">&#9888;&#65039;</span>
        <span class="sync-banner-msg"><strong>Sua playlist mudou no Spotify:</strong> ${esc(summary)}</span>
        <div class="sync-banner-actions">
          <button class="sync-btn-view" id="sync-btn-view" type="button">Ver mudanças</button>
          <button class="sync-btn-dismiss" id="sync-btn-dismiss" type="button">Agora não</button>
        </div>
      </div>`;

    document.getElementById('sync-btn-view').addEventListener('click', function () {
      openDiffModal(diff);
    });
    document.getElementById('sync-btn-dismiss').addEventListener('click', function () {
      removeBanner();
    });
  }

  /* ── modal de diff ── */

  function buildDiffBody(diff) {
    let html = '';

    if (diff.added.length) {
      html += `<div class="sync-diff-section">
        <div class="sync-diff-section-title">Entraram (${diff.added.length})</div>
        <ul class="sync-diff-list">`;
      diff.added.forEach(function (t) {
        html += `<li class="sync-diff-item sync-diff-added">
          <strong>${esc(t.title)}</strong>
          <div class="sync-diff-meta">${esc(t.artist)}${t.album ? ' — ' + esc(t.album) : ''}${t.date ? ' (' + esc(t.date) + ')' : ''}</div>
        </li>`;
      });
      html += '</ul></div>';
    }

    if (diff.removed.length) {
      html += `<div class="sync-diff-section">
        <div class="sync-diff-section-title">Saíram (${diff.removed.length})</div>
        <ul class="sync-diff-list">`;
      diff.removed.forEach(function (t) {
        html += `<li class="sync-diff-item sync-diff-removed">
          <strong>${esc(t.title)}</strong>
          <div class="sync-diff-meta">${esc(t.artist)}${t.album ? ' — ' + esc(t.album) : ''}${t.date ? ' (' + esc(t.date) + ')' : ''}</div>
        </li>`;
      });
      html += '</ul></div>';
    }

    if (diff.localDupes && diff.localDupes.length) {
      html += `<div class="sync-diff-section">
        <div class="sync-diff-section-title">Repetidas no painel (${diff.localDupes.length})</div>
        <ul class="sync-diff-list">`;
      diff.localDupes.forEach(function (t) {
        html += `<li class="sync-diff-item sync-diff-dup">
          <strong>${esc(t.title)}</strong>
          <div class="sync-diff-meta">${esc(t.artist)} — aparece ${t.count}× no painel, mas o Spotify tem 1 cópia</div>
        </li>`;
      });
      html += '</ul></div>';
    }

    if (diff.dupes.length) {
      html += `<div class="sync-diff-section">
        <div class="sync-diff-section-title">Duplicadas no Spotify (${diff.dupes.length})</div>
        <ul class="sync-diff-list">`;
      diff.dupes.forEach(function (t) {
        html += `<li class="sync-diff-item sync-diff-dup">
          <strong>${esc(t.title)}</strong>
          <div class="sync-diff-meta">${esc(t.artist)} — aparece ${t.count}× na playlist do Spotify</div>
        </li>`;
      });
      html += '</ul></div>';
    }

    // Seção recolhida para diferenças de metadados (não aplicadas)
    if (diff.changed && diff.changed.length) {
      html += `<div class="sync-diff-section sync-diff-meta-section">
        <div class="sync-diff-section-title sync-diff-meta-toggle" role="button" tabindex="0"
             id="sync-diff-meta-toggle" aria-expanded="false" style="cursor:pointer;user-select:none">
          Diferenças de nome ou ano (não serão alteradas) <span id="sync-diff-meta-arrow">&#9658;</span>
        </div>
        <ul class="sync-diff-list" id="sync-diff-meta-list" style="display:none">`;
      diff.changed.forEach(function (t) {
        var localParts = [];
        var spParts = [];
        if (t.localAlbum) localParts.push('álbum: ' + t.localAlbum);
        if (t.localYear)  localParts.push('ano: '   + t.localYear);
        if (t.spAlbum)    spParts.push(t.spAlbum);
        if (t.spYear)     spParts.push(t.spYear);
        var lineDesc = 'atual: ' + (localParts.join(', ') || '—') + ' → Spotify: ' + (spParts.join(', ') || '—');
        html += `<li class="sync-diff-item sync-diff-changed">
          <strong>${esc(t.title)}</strong> — ${esc(t.artist)} | ${esc(lineDesc)}
        </li>`;
      });
      html += '</ul></div>';
    }

    if (!html) html = '<p style="color:var(--ink-3);font-size:var(--fs-sm)">Nenhuma diferença encontrada.</p>';
    return html;
  }

  function openDiffModal(diff) {
    if (typeof window.openModal !== 'function') {
      alert('Função openModal não disponível.');
      return;
    }

    const body = buildDiffBody(diff);

    // Trava C: detectar remoção em massa (>20%) usando tamanho da PLAYLIST
    var _plSize = diff.playlistSize || (window._syncRows || []).length;
    var massRemoval = _plSize ? diff.removed.length / _plSize > 0.2 : false;
    var removedPct = _plSize ? Math.round(diff.removed.length / _plSize * 100) : 0;

    const foot = document.createElement('div');
    foot.style.cssText = 'display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap;';

    var warnEl = null;
    if (massRemoval) {
      warnEl = document.createElement('p');
      warnEl.style.cssText = 'width:100%;margin:0 0 8px;font-size:var(--fs-xs);color:#e17055;font-weight:600';
      warnEl.textContent = '⚠ ' + removedPct + '% das faixas locais estão como "saídas". Confirme antes de atualizar.';
      foot.appendChild(warnEl);
    }

    const btnUpdate = document.createElement('button');
    var confirmed = !massRemoval; // já confirmado se não há remoção em massa
    if (massRemoval) {
      btnUpdate.textContent = 'Confirmar remoção de ' + diff.removed.length + ' faixas';
      btnUpdate.style.cssText = 'border:0;cursor:pointer;font:600 var(--fs-sm) var(--body);border-radius:8px;padding:8px 16px;background:#c0392b;color:#fff;';
    } else {
      btnUpdate.textContent = 'Atualizar painel';
      btnUpdate.style.cssText = 'border:0;cursor:pointer;font:600 var(--fs-sm) var(--body);border-radius:8px;padding:8px 16px;background:var(--accent-fill);color:#fff;';
    }
    const btnClose = document.createElement('button');
    btnClose.textContent = 'Fechar';
    btnClose.style.cssText = 'border:1px solid var(--line-2);cursor:pointer;font:600 var(--fs-sm) var(--body);border-radius:8px;padding:8px 14px;background:none;color:var(--ink-3);';
    foot.appendChild(btnClose);
    foot.appendChild(btnUpdate);

    const md = window.openModal({
      title: 'Mudanças na playlist',
      body: body,
      foot: foot,
      size: 'md'
    });

    // Listener para a seção recolhida de metadados
    if (md && md.m) {
      var toggleEl = md.m.querySelector('#sync-diff-meta-toggle');
      var listEl   = md.m.querySelector('#sync-diff-meta-list');
      var arrowEl  = md.m.querySelector('#sync-diff-meta-arrow');
      if (toggleEl && listEl) {
        function handleMetaToggle() {
          var expanded = listEl.style.display !== 'none';
          listEl.style.display = expanded ? 'none' : '';
          toggleEl.setAttribute('aria-expanded', expanded ? 'false' : 'true');
          if (arrowEl) arrowEl.innerHTML = expanded ? '&#9658;' : '&#9660;';
        }
        toggleEl.addEventListener('click', handleMetaToggle);
        toggleEl.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleMetaToggle(); }
        });
      }
    }

    btnClose.addEventListener('click', function () { md.close(); });
    btnUpdate.addEventListener('click', function () {
      if (!confirmed) {
        // segundo clique confirma
        confirmed = true;
        btnUpdate.textContent = 'Sim, remover ' + diff.removed.length + ' faixas';
        btnUpdate.style.background = '#922b21';
        if (warnEl) warnEl.textContent = 'Clique novamente para confirmar definitivamente.';
        return;
      }
      md.close();
      doUpdate(diff, massRemoval);
    });
  }

  /* ── fusão de dados pessoais de duplicatas ── */

  function mergeAndRemoveDupes(localDupes) {
    if (!localDupes || !localDupes.length) return;

    var tagsKey = 'catalogo-musical:tags';
    var tagsData;
    try {
      var raw = localStorage.getItem(tagsKey);
      tagsData = raw ? JSON.parse(raw) : {};
    } catch (e) {
      tagsData = {};
    }
    if (!tagsData.musicas) tagsData.musicas = {};

    var localRows = window._syncRows || [];

    for (var d = 0; d < localDupes.length; d++) {
      var dupeId = localDupes[d].id;

      // Todas as linhas do painel com este id
      var rows = localRows.filter(function (r) {
        return (r.id || (r.m && r.m.id)) === dupeId;
      });
      if (rows.length < 2) continue;

      // Score = favorita (1) + nº de etiquetas
      function calcScore(row) {
        var rId = row.id || (row.m && row.m.id) || '';
        var entry = tagsData.musicas[rId] || {};
        return (entry.f ? 1 : 0) + (Array.isArray(entry.t) ? entry.t.length : 0);
      }

      var scored = rows.map(function (r) {
        return { row: r, score: calcScore(r), n: r.n || 0 };
      });

      // Maior score vence; empate: menor n (posição mais antiga)
      scored.sort(function (a, b) {
        if (b.score !== a.score) return b.score - a.score;
        return a.n - b.n;
      });

      var survivorId = scored[0].row.id || (scored[0].row.m && scored[0].row.m.id) || '';
      var survivorEntry = tagsData.musicas[survivorId] || {};

      // Fundir dados dos perdedores na sobrevivente
      for (var i = 1; i < scored.length; i++) {
        var loserId = scored[i].row.id || (scored[i].row.m && scored[i].row.m.id) || '';
        var loserEntry = tagsData.musicas[loserId] || {};

        if (loserEntry.f) survivorEntry.f = true;

        if (Array.isArray(loserEntry.t) && loserEntry.t.length) {
          if (!Array.isArray(survivorEntry.t)) survivorEntry.t = [];
          loserEntry.t.forEach(function (tag) {
            if (!survivorEntry.t.includes(tag)) survivorEntry.t.push(tag);
          });
        }
      }

      tagsData.musicas[survivorId] = survivorEntry;
    }

    try {
      localStorage.setItem(tagsKey, JSON.stringify(tagsData));
    } catch (e) {
      console.warn('[sync] mergeAndRemoveDupes: falha ao salvar tags', e);
    }
  }

  /* ── atualização ── */

  function doUpdate(diff, forceConfirmed) {
    // Trava D: re-verificar por dentro antes de gravar
    if (!diff.spotifyRows || !diff.spotifyRows.length) {
      showToast('Erro: lista de faixas vazia. Nada foi alterado.');
      return;
    }
    var localRows = window._syncRows || [];
    if (!forceConfirmed && isMassRemoval(diff, localRows)) {
      showToast('Cancelado: mais de 20% das faixas seriam removidas. Use o botão com confirmação explícita.');
      return;
    }

    // Trava E: salvar cópia e verificar que foi salva
    var undoData = JSON.stringify(localRows);
    try {
      localStorage.setItem('sync:undo', undoData);
      var verify = localStorage.getItem('sync:undo');
      if (!verify || verify.length < 2) throw new Error('verificação do backup falhou');
    } catch (e) {
      console.error('[sync] backup falhou:', e);
      showToast('Não foi possível salvar a cópia de segurança (armazenamento cheio?). Atualização cancelada.');
      return;
    }
    try { localStorage.setItem('sync:undo-ts', String(Date.now())); } catch(e) {}

    // Registrar também no histórico permanente (não expira)
    try { localStorage.setItem('sync:undo-persist', undoData); } catch(e) {}
    try { localStorage.setItem('sync:undo-persist-ts', String(Date.now())); } catch(e) {}

    // Trava F: verificação pré-gravação — nenhuma faixa que continua pode perder um campo preenchido
    var localMapCheck = new Map();
    for (var ci = 0; ci < localRows.length; ci++) {
      var cr = localRows[ci];
      var cId = cr.id || (cr.m && cr.m.id) || '';
      if (cId) localMapCheck.set(cId, cr);
    }
    var checkFailed = false;
    var lostFieldLog = [];
    for (var ri = 0; ri < diff.spotifyRows.length && !checkFailed; ri++) {
      var newRow = diff.spotifyRows[ri];
      var newM = newRow[6];
      var newId = newM && newM.id;
      if (!newId) continue;
      var origRow = localMapCheck.get(newId);
      if (!origRow || !origRow.m) continue;
      for (var fkey in origRow.m) {
        var fval = origRow.m[fkey];
        if (fval === undefined || fval === null || fval === '') continue;
        var rval = newM[fkey];
        if (rval === undefined || rval === null || rval === '') {
          lostFieldLog.push({id: newId, field: fkey, was: fval});
          checkFailed = true;
          break;
        }
      }
    }
    if (checkFailed) {
      console.warn('[sync] campos que se perderiam (aborto):', lostFieldLog);
      showToast('Nada foi alterado — verificação interna falhou');
      return;
    }

    // Fundir dados pessoais de duplicatas antes de remover
    mergeAndRemoveDupes(diff.localDupes);

    // Construir catálogo completo: playlist rows + todas as outras músicas existentes
    // Faixas que saíram da playlist ficam no catálogo mas saem de newPlIds
    var _fullRows = diff.spotifyRows; // fallback
    var _newPlIds = diff.spotifyRows.map(function(r) { return r[6] && r[6].id; }).filter(Boolean);
    try {
      var _rawCat = JSON.parse(localStorage.getItem('catalogo-musical:v1') || 'null');
      if (_rawCat && Array.isArray(_rawCat.rows)) {
        var _catMap = new Map();
        for (var _cri = 0; _cri < _rawCat.rows.length; _cri++) {
          var _crr = _rawCat.rows[_cri]; var _crid = _crr && _crr[6] && _crr[6].id;
          if (_crid) _catMap.set(_crid, _crr);
        }
        // Adicionar novas faixas que ainda não estão no catálogo
        var _mxN = _rawCat.rows.reduce(function(mx, r) { return (Array.isArray(r) && (r[0]||0) > mx) ? r[0] : mx; }, 0);
        var _extra = diff.spotifyRows.filter(function(r) { return r[6] && r[6].id && !_catMap.has(r[6].id); })
                                     .map(function(r, i) { return [_mxN + i + 1, r[1], r[2], r[3], r[4], r[5], r[6]]; });
        _fullRows = _rawCat.rows.concat(_extra);
      }
    } catch(_e) {}

    // Atualizar last-playlist com apenas os IDs da playlist (não do catálogo inteiro)
    try {
      var _lpSave = JSON.parse(localStorage.getItem('catalogo-musical:last-playlist') || '{}');
      if (_lpSave && _lpSave.name) {
        _lpSave.ids   = _newPlIds;
        _lpSave.total = _newPlIds.length;
        localStorage.setItem('catalogo-musical:last-playlist', JSON.stringify(_lpSave));
      }
    } catch(_e) {}

    // Trava: catálogo nunca encolhe por atualização de playlist
    try {
      var _guardCur = JSON.parse(localStorage.getItem('catalogo-musical:v1') || 'null');
      if (_guardCur && Array.isArray(_guardCur.rows) && _fullRows.length < _guardCur.rows.length) {
        console.warn('[sync] BLOQUEADO: fullRows(' + _fullRows.length + ') < catálogo(' + _guardCur.rows.length + ')');
        showToast('Atualização em manutenção — tente novamente em breve');
        return;
      }
    } catch(_e) {}

    if (typeof window.syncDoUpdate === 'function') {
      try {
        window.syncDoUpdate(_fullRows);
      } catch (e) {
        console.error('[sync] syncDoUpdate falhou:', e);
        showToast('Erro ao atualizar o painel: ' + (e.message || e));
        return;
      }
    } else {
      console.warn('[sync] window.syncDoUpdate não está disponível.');
      showToast('Atualização pendente: syncDoUpdate não implementado ainda.');
      return;
    }

    removeBanner();
    showUndoBar();
    // Atualizar visibilidade do botão "Restaurar cópia anterior"
    if (typeof window.syncUpdateRestoreVisibility === 'function') {
      window.syncUpdateRestoreVisibility();
    }
  }

  function showUndoBar() {
    removeUndoBar();
    const painel = document.getElementById('painel');
    if (!painel) return;

    let seconds = 60;
    const bar = document.createElement('div');
    bar.id = 'sync-undo-bar';
    bar.className = 'sync-undo-bar';
    bar.innerHTML = `
      <span>Playlist atualizada.</span>
      <button id="sync-undo-btn" type="button">Desfazer</button>
      <span class="sync-undo-timer" id="sync-undo-timer">${seconds}s</span>`;

    // Inserir após o banner mount (ou antes do primeiro filho)
    const mount = document.getElementById('sync-banner-mount');
    if (mount && mount.nextSibling) {
      painel.insertBefore(bar, mount.nextSibling);
    } else {
      painel.insertBefore(bar, painel.firstChild);
    }

    document.getElementById('sync-undo-btn').addEventListener('click', function () {
      clearInterval(timer);
      undoUpdate();
    });

    const timer = setInterval(function () {
      seconds--;
      const timerEl = document.getElementById('sync-undo-timer');
      if (timerEl) timerEl.textContent = seconds + 's';
      if (seconds <= 0) {
        clearInterval(timer);
        removeUndoBar();
        localStorage.removeItem('sync:undo');
        // sync:undo removido — atualizar visibilidade do botão restaurar
        if (typeof window.syncUpdateRestoreVisibility === 'function') {
          window.syncUpdateRestoreVisibility();
        }
      }
    }, 1000);
  }

  function undoUpdate() {
    const raw = localStorage.getItem('sync:undo');
    if (!raw) { showToast('Nada para desfazer.'); return; }
    let saved;
    try { saved = JSON.parse(raw); } catch (e) { showToast('Erro ao desfazer.'); return; }

    if (typeof window.syncDoUpdate === 'function') {
      // Reconstruir formato de linhas a partir do backup _syncRows
      // saved = [{id, n, title, artist, album, date, ...}]
      // syncDoUpdate espera newRows no formato [n, title, artist, album, sec, date, {m}]
      const rows = saved.map(function (t) {
        const row = [t.n, t.title, t.artist, t.album, t.sec || 0, t.date];
        if (t.m) row.push(t.m);
        return row;
      });
      try {
        window.syncDoUpdate(rows);
        showToast('Desfeito — playlist restaurada.');
      } catch (e) {
        showToast('Erro ao desfazer: ' + (e.message || e));
        return;
      }
    } else {
      showToast('syncDoUpdate não disponível para desfazer.');
      return;
    }

    localStorage.removeItem('sync:undo');
    removeUndoBar();
    // sync:undo removido — atualizar visibilidade do botão restaurar
    if (typeof window.syncUpdateRestoreVisibility === 'function') {
      window.syncUpdateRestoreVisibility();
    }
  }

  /* ── busca de faixas no Spotify (paginada) ── */

  /* Usa a mesma lógica de spotifyFetchPlaylistTracks em script.js:
     o endpoint /items retorna a faixa em item.item (formato novo) ou item.track (legado);
     ambos os campos devem ser pedidos via ?fields= e tentados nessa ordem. */
  async function fetchAllSpotifyTracks(token, playlistId) {
    const tracks = [];
    let skippedCount = 0;
    let expectedTotal = null;
    let url = `https://api.spotify.com/v1/playlists/${encodeURIComponent(playlistId)}/items?limit=100&fields=total,next,items(item(id,name,artists(name),album(name,release_date),duration_ms,is_local),track(id,name,artists(name),album(name,release_date),duration_ms,is_local))`;

    while (url) {
      const resp = await fetch(url, {
        headers: { Authorization: 'Bearer ' + token }
      });

      if (!resp.ok) {
        const text = await resp.text().catch(() => '');
        console.error('[sync] Spotify API', resp.status, text.slice(0, 300));
        let msg;
        if (resp.status === 401) msg = 'Sessão expirada — reconecte o Spotify.';
        else if (resp.status === 403) msg = 'Sem permissão para ler esta playlist. Reconecte o Spotify.';
        else if (resp.status === 404) msg = 'Playlist não encontrada no Spotify.';
        else msg = 'Erro ' + resp.status + ' ao buscar a playlist no Spotify.';
        throw new Error(msg);
      }

      const data = await resp.json();
      if (expectedTotal === null && typeof data.total === 'number') expectedTotal = data.total;
      for (const item of (data.items || [])) {
        const t = item ? (item.item || item.track) : null;
        if (!t || t.is_local || !t.id) { skippedCount++; continue; }
        tracks.push(t);
      }
      url = data.next || null;
    }

    return { tracks, expectedTotal, skippedCount };
  }

  /* ── travas de segurança ── */

  function isMassRemoval(diff, localRows) {
    if (!localRows || !localRows.length) return false;
    return diff.removed.length / localRows.length > 0.2;
  }

  /* ── comparação ── */

  function extractYear(releaseDate) {
    if (!releaseDate) return '';
    return String(releaseDate).slice(0, 4);
  }

  /**
   * isSuffixOnlyChange(localStr, spStr)
   * Retorna true se a diferença entre as duas strings é apenas um sufixo de edição especial.
   * Sufixos reconhecidos (case-insensitive, em parênteses/colchetes ou após hífen/travessão):
   *   Remastered, Deluxe, Deluxe Edition, Special Edition, Anniversary Edition,
   *   Nth Anniversary Edition, Bonus Track(s), Expanded, Expanded Edition,
   *   Limited Edition, Collector's Edition, YYYY Remaster, YYYY Mix,
   *   Mono, Stereo, Explicit, Super Deluxe
   */
  function isSuffixOnlyChange(localStr, spStr) {
    // Termos que constituem sufixos de edição (padrão sem âncoras)
    var TERM = '(?:' + [
      'super\\s+deluxe',
      'deluxe\\s+edition',
      'deluxe\\s+version',
      'deluxe',
      'special\\s+edition',
      '(?:\\d+(?:st|nd|rd|th)\\s+)?anniversary\\s+edition',
      'bonus\\s+tracks?',
      'expanded\\s+edition',
      'expanded',
      'limited\\s+edition',
      "collector['']s\\s+edition",
      '\\d{4}\\s+(?:remaster(?:ed)?|mix)',
      'remaster(?:ed)?\\s+version',
      'remaster(?:ed)?(?:\\s+\\d{4})?',
      'reissue',
      'mono',
      'stereo',
      'explicit'
    ].join('|') + ')';

    // Padrão para remover sufixo no final da string:
    // " (Termo)" | " [Termo]" | " - Termo" | " — Termo" | " – Termo"
    var STRIP_RE = new RegExp(
      '\\s*(?:' +
        '\\(\\s*' + TERM + '\\s*\\)|' +   // (Termo)
        '\\[\\s*' + TERM + '\\s*\\]|' +   // [Termo]
        '[\\-\\u2013\\u2014]\\s*' + TERM + // - Termo  /  – Termo  /  — Termo
      ')\\s*$',
      'i'
    );

    function stripSuffixes(s) {
      var result = String(s || '').trim();
      var prev;
      do {
        prev = result;
        result = result.replace(STRIP_RE, '').trim();
      } while (result !== prev);
      return result;
    }

    return norm(stripSuffixes(localStr)) === norm(stripSuffixes(spStr));
  }

  function buildDiff(localRows, spTracks) {
    // Mapear faixas locais por ID Spotify e por chave normalizada
    const localById = new Map();
    const localByKey = new Map();

    for (const row of localRows) {
      const id = row.id || (row.m && row.m.id) || '';
      const key = norm(row.title) + '||' + norm(row.artist) + '||' + norm(row.album);
      if (id) {
        if (!localById.has(id)) localById.set(id, []);
        localById.get(id).push(row);
      } else {
        if (!localByKey.has(key)) localByKey.set(key, []);
        localByKey.get(key).push(row);
      }
    }

    // Contagem de IDs no Spotify (detectar duplicatas)
    const spIdCount = new Map();
    for (const t of spTracks) {
      spIdCount.set(t.id, (spIdCount.get(t.id) || 0) + 1);
    }

    // Faixas únicas do Spotify (para comparação de metadados)
    const spUnique = new Map();
    for (const t of spTracks) {
      if (!spUnique.has(t.id)) spUnique.set(t.id, t);
    }

    // IDs presentes no Spotify
    const spIdSet = new Set(spTracks.map(t => t.id));

    // Duplicadas no Spotify
    const dupes = [];
    for (const [id, count] of spIdCount) {
      if (count > 1) {
        const t = spUnique.get(id);
        dupes.push({
          id: id,
          title: t.name,
          artist: (t.artists || []).map(a => a.name).join(', '),
          count: count
        });
      }
    }

    // Faixas removidas: local tem ID mas Spotify não tem
    const removed = [];
    const matchedLocalIds = new Set();

    for (const [id, rows] of localById) {
      if (!spIdSet.has(id)) {
        for (const row of rows) {
          removed.push({ id, title: row.title, artist: row.artist, album: row.album, date: row.date });
        }
      } else {
        for (const row of rows) matchedLocalIds.add(id + '||' + row.n);
      }
    }

    // Faixas sem ID local: tentar casar por key
    const unmatchedLocal = [];
    for (const [key, rows] of localByKey) {
      // Tentar encontrar um track no Spotify com mesma key
      let found = false;
      for (const t of spUnique.values()) {
        const spKey = norm(t.name) + '||' +
          norm((t.artists || []).map(a => a.name).join(', ')) + '||' +
          norm(t.album ? t.album.name : '');
        if (spKey === key) { found = true; break; }
      }
      if (!found) {
        for (const row of rows) {
          unmatchedLocal.push({
            title: row.title, artist: row.artist, album: row.album, date: row.date,
            warn: 'Sem ID Spotify — comparação por título/artista/álbum'
          });
        }
      }
    }

    removed.push(...unmatchedLocal);

    // Faixas adicionadas: Spotify tem track que não está no local
    const localAllIds = new Set(localRows.map(r => r.id || (r.m && r.m.id) || '').filter(Boolean));
    const localAllKeys = new Set();
    for (const row of localRows) {
      const key = norm(row.title) + '||' + norm(row.artist) + '||' + norm(row.album);
      localAllKeys.add(key);
    }

    const added = [];
    const seenAdded = new Set();
    for (const t of spTracks) {
      if (!localAllIds.has(t.id)) {
        const spKey = norm(t.name) + '||' +
          norm((t.artists || []).map(a => a.name).join(', ')) + '||' +
          norm(t.album ? t.album.name : '');
        if (!localAllKeys.has(spKey) && !seenAdded.has(t.id)) {
          seenAdded.add(t.id);
          added.push({
            id: t.id,
            title: t.name,
            artist: (t.artists || []).map(a => a.name).join(', '),
            album: t.album ? t.album.name : '',
            date: extractYear(t.album ? t.album.release_date : '')
          });
        }
      }
    }

    // Mudanças de metadados (ano, álbum) em faixas que existem nos dois lados
    // A2: ignorar se a diferença de álbum for apenas sufixo de edição especial
    const changed = [];
    for (const [id, localList] of localById) {
      if (!spUnique.has(id)) continue;
      const sp = spUnique.get(id);
      const spYear = extractYear(sp.album ? sp.album.release_date : '');
      const spAlbum = sp.album ? sp.album.name : '';

      for (const row of localList) {
        const localYear = String(row.date || '').slice(0, 4);

        // Se o álbum do Spotify difere apenas por sufixo de edição, ignorar
        // (isso também cobre mudanças de ano causadas pela edição especial)
        if (isSuffixOnlyChange(row.album || '', spAlbum)) continue;

        const changes = [];
        if (spYear && localYear && spYear !== localYear) {
          changes.push('ano: ' + localYear + ' → ' + spYear);
        }
        if (spAlbum && norm(spAlbum) !== norm(row.album || '')) {
          changes.push('álbum: "' + row.album + '" → "' + spAlbum + '"');
        }
        if (changes.length) {
          changed.push({
            id,
            title: row.title,
            artist: row.artist,
            changes,
            localAlbum: row.album || '',
            localYear: localYear,
            spAlbum: spAlbum,
            spYear: spYear,
            suffixOnly: false
          });
        }
      }
    }

    // Duplicadas no PAINEL (mesmo ID aparece mais de uma vez localmente)
    const localIdCount = new Map();
    for (const row of localRows) {
      const id = row.id || (row.m && row.m.id) || '';
      if (id) localIdCount.set(id, (localIdCount.get(id) || 0) + 1);
    }
    const localDupes = [];
    const seenLocalDupe = new Set();
    for (const row of localRows) {
      const id = row.id || (row.m && row.m.id) || '';
      if (!id || seenLocalDupe.has(id)) continue;
      const cnt = localIdCount.get(id) || 0;
      if (cnt > 1) { seenLocalDupe.add(id); localDupes.push({ id, title: row.title, artist: row.artist, count: cnt }); }
    }

    // A3: Construir spotifyRows preservando metadados locais para faixas existentes
    // Para faixas novas: usar dados do Spotify normalmente
    let n = 1;
    const spotifyRows = spTracks.map(function (t) {
      const spArtist = (t.artists || []).map(a => a.name).join(', ');
      const spAlbum  = t.album ? t.album.name : '';
      const spYear   = extractYear(t.album ? t.album.release_date : '');
      const spSec    = t.duration_ms ? Math.round(t.duration_ms / 1000) : 0;

      var localRow = localById.get(t.id) ? localById.get(t.id)[0] : null;

      if (localRow) {
        // Faixa existente: preservar TODOS os campos do registro local,
        // inclusive os que o código não conhece (m.x, m.ty, m.gs, etc.).
        // Apenas n (posição) é atualizado para refletir a ordem nova no Spotify.
        var sec = localRow.sec ? localRow.sec : spSec;
        var localDate = localRow.date || spYear;
        var mCopy = localRow.m ? Object.assign({}, localRow.m) : {id: t.id};
        if (!mCopy.id) mCopy.id = t.id;
        return [n++, localRow.title, localRow.artist, localRow.album || '', sec, localDate, mCopy];
      } else {
        // Faixa nova: usar dados do Spotify
        return [n++, t.name, spArtist, spAlbum, spSec, spYear, { id: t.id }];
      }
    });

    return { added, removed, dupes, localDupes, changed, spotifyRows };
  }

  /* ── busca de playlist por nome ── */

  async function findPlaylistByName(token, name) {
    var url = 'https://api.spotify.com/v1/me/playlists?limit=50';
    var matches = [];
    while (url) {
      var resp = await fetch(url, { headers: { Authorization: 'Bearer ' + token } });
      if (!resp.ok) return null;
      var data = await resp.json();
      (data.items || []).forEach(function (p) {
        if (p && p.name === name) matches.push(p);
      });
      url = data.next || null;
    }
    if (matches.length === 1) return matches[0];
    if (matches.length > 1) return matches; // ambíguo
    return null;
  }

  /* ── modal de vínculo de playlist ── */

  async function showLinkModal(token, suggestedName) {
    var url = 'https://api.spotify.com/v1/me/playlists?limit=50';
    var all = [];
    while (url) {
      var resp = await fetch(url, { headers: { Authorization: 'Bearer ' + token } });
      if (!resp.ok) break;
      var data = await resp.json();
      all = all.concat((data.items || []).filter(function(p){ return p && p.id; }));
      url = data.next || null;
    }
    if (!all.length) { showToast('Nenhuma playlist encontrada no Spotify.'); return; }

    var bodyHtml = '<p style="margin:0 0 12px;color:var(--ink-3);font-size:var(--fs-sm)">Qual playlist do Spotify corresponde a este painel?</p><div style="display:flex;flex-direction:column;gap:4px;max-height:50vh;overflow-y:auto">';
    all.forEach(function (p) {
      var isSugg = suggestedName && p.name === suggestedName;
      bodyHtml += '<label style="display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:8px;cursor:pointer;border:1px solid ' + (isSugg ? 'hsla(var(--h),65%,62%,.5)' : 'var(--line-2)') + ';background:' + (isSugg ? 'var(--accent-soft)' : 'transparent') + '">';
      bodyHtml += '<input type="radio" name="syncpl" value="' + esc(p.id) + '"' + (isSugg ? ' checked' : '') + ' style="accent-color:var(--accent-fill)">';
      bodyHtml += '<span style="font:500 var(--fs-sm) var(--body);color:var(--ink-2)">' + esc(p.name) + '</span>';
      bodyHtml += '<span style="margin-left:auto;font:400 var(--fs-xs) var(--body);color:var(--ink-3)">' + (p.tracks ? p.tracks.total : '') + ' faixas</span>';
      bodyHtml += '</label>';
    });
    bodyHtml += '</div>';

    if (typeof window.openModal !== 'function') { showToast('openModal não disponível.'); return; }
    var foot = document.createElement('div');
    foot.style.cssText = 'display:flex;justify-content:flex-end;gap:8px';
    var btnOk = document.createElement('button');
    btnOk.textContent = 'Vincular e verificar';
    btnOk.style.cssText = 'border:0;cursor:pointer;font:600 var(--fs-sm) var(--body);border-radius:8px;padding:8px 16px;background:var(--accent-fill);color:#fff';
    var btnCancel = document.createElement('button');
    btnCancel.textContent = 'Cancelar';
    btnCancel.style.cssText = 'border:1px solid var(--line-2);cursor:pointer;font:600 var(--fs-sm) var(--body);border-radius:8px;padding:8px 14px;background:none;color:var(--ink-3)';
    foot.appendChild(btnCancel); foot.appendChild(btnOk);

    var md = window.openModal({ title: 'Vincular playlist', body: bodyHtml, foot: foot, size: 'md' });
    btnCancel.addEventListener('click', function(){ md.close(); });
    btnOk.addEventListener('click', function(){
      var checked = md.m.querySelector('input[name="syncpl"]:checked');
      if (!checked) { showToast('Selecione uma playlist.'); return; }
      md.close();
      if (typeof window.syncLinkPlaylistId === 'function') window.syncLinkPlaylistId(checked.value);
      syncCheck(false);
    });
  }

  /* ── função principal ── */

  // syncCheck retorna Promise<boolean>:
  //   true  = buildDiff completou com sucesso (com ou sem mudanças)
  //   false = falha precoce (sem token, sem playlist, erro de rede, etc.)
  async function syncCheck(isAuto) {
    if (typeof window.spotifyUserToken !== 'function') {
      if (!isAuto) showToast('Função spotifyUserToken não disponível.');
      return false;
    }

    let token;
    try {
      token = await window.spotifyUserToken();
    } catch (e) {
      if (!isAuto) showToast('Erro ao obter token do Spotify: ' + (e.message || e));
      return false;
    }

    if (!token) {
      if (!isAuto) showToast('Faça login no Spotify para verificar mudanças.');
      return false;
    }

    // Tentar obter o ID da playlist
    var playlistId = (typeof state !== 'undefined' && state.playlistSpId) ? state.playlistSpId : null;

    if (!playlistId) {
      var filterName = window._syncPlFilterName || null;
      if (!filterName) {
        if (!isAuto) showToast('Nenhuma playlist ativa no painel.');
        return false;
      }
      if (!isAuto) showToast('Verificando…');
      // Tentar achar pelo nome
      var found;
      try { found = await findPlaylistByName(token, filterName); } catch(e) { found = null; }
      if (found && !Array.isArray(found)) {
        // Único resultado: vincular automaticamente
        if (typeof window.syncLinkPlaylistId === 'function') window.syncLinkPlaylistId(found.id);
        playlistId = found.id;
      } else {
        // Ambíguo ou não encontrado: mostrar picker
        if (!isAuto) await showLinkModal(token, filterName);
        // Não marcar session key — deixa tentar na próxima abertura
        return false;
      }
    }

    // Fonte correta: faixas da playlist aberta, nunca o catálogo inteiro
    var _lp2 = null;
    try { _lp2 = JSON.parse(localStorage.getItem('catalogo-musical:last-playlist') || 'null'); } catch(e) {}
    var _allRows2 = window._syncRows || [];
    var localRows;
    if (_lp2 && Array.isArray(_lp2.ids) && _lp2.ids.length) {
      var _plIdSet2 = new Set(_lp2.ids);
      var _storeRaw2 = null;
      try { _storeRaw2 = JSON.parse(localStorage.getItem('catalogo-musical:v1') || 'null'); } catch(e) {}
      if (_storeRaw2 && Array.isArray(_storeRaw2.rows)) {
        localRows = _storeRaw2.rows
          .filter(function(r) { return r && r[6] && r[6].id && _plIdSet2.has(r[6].id); })
          .map(function(r) { return { id: r[6].id, n: r[0], title: r[1], artist: r[2], album: r[3] || '', sec: r[4] || 0, date: r[5] || '', m: r[6] }; });
      } else {
        localRows = _allRows2.filter(function(r) { var id = r.id || (r.m && r.m.id) || ''; return _plIdSet2.has(id); });
      }
    } else {
      localRows = _allRows2;
    }
    if (!localRows || !localRows.length) {
      if (!isAuto) showToast('Os dados do painel ainda não foram carregados.');
      return false;
    }

    if (!isAuto) showToast('Verificando playlist no Spotify…');

    var fetchResult;
    try {
      fetchResult = await fetchAllSpotifyTracks(token, playlistId);
    } catch (e) {
      showToast(e.message || 'Erro ao buscar a playlist no Spotify.');
      return false;
    }

    var spTracks = fetchResult.tracks;
    var expectedTotal = fetchResult.expectedTotal;
    var skippedCount = fetchResult.skippedCount;

    // Trava B: lista vazia
    if (!spTracks.length && (expectedTotal === null || expectedTotal > 0)) {
      showToast('Não consegui ler nenhuma faixa da playlist. Nada foi alterado.');
      return false;
    }

    // Trava A: total não bate (página faltando ou resposta incompleta)
    if (typeof expectedTotal === 'number' && spTracks.length + skippedCount < expectedTotal) {
      var got = spTracks.length + skippedCount, exp = expectedTotal;
      console.warn('[sync] total incompleto: lido ' + got + ', esperado ' + exp);
      showToast('Não consegui ler a playlist inteira (' + got + '/' + exp + '). Nada foi alterado.');
      return false;
    }

    var diff = buildDiff(localRows, spTracks);
    diff.playlistSize = localRows.length; // tamanho da playlist (não do catálogo)
    // Metadados (changed) não contam para disparar o banner — são apenas informativos
    var hasDiff = diff.added.length || diff.removed.length || diff.dupes.length || diff.localDupes.length;

    if (!hasDiff) {
      if (!isAuto) showToast('Playlist está atualizada ✓');
      return true; // sucesso: buildDiff rodou sem erros
    }

    showBanner(diff);
    return true; // sucesso
  }

  window.syncCheck = syncCheck;

  /* ── auto-check ── */

  var _autoRetries = 0;
  function trySyncAutoCheck() {
    if (sessionStorage.getItem('sync:checked')) return;
    if (!window._syncRows || !window.spotifyUserToken) {
      if (_autoRetries++ < 15) setTimeout(trySyncAutoCheck, 1000);
      return;
    }
    var hasId = typeof state !== 'undefined' && state.playlistSpId;
    var hasName = !!window._syncPlFilterName;
    if (hasId || hasName) {
      // B) NÃO marcar a session key antes de syncCheck terminar.
      // Marcar SOMENTE após resultado bem-sucedido (buildDiff completou).
      // Em caso de falha (sem token, sem playlist, erro de rede): não marcar,
      // para que a próxima abertura da página tente novamente.
      syncCheck(true).then(function (ok) {
        if (ok) sessionStorage.setItem('sync:checked', '1');
      });
    } else if (_autoRetries++ < 15) {
      setTimeout(trySyncAutoCheck, 1000);
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    setTimeout(trySyncAutoCheck, 2000);
  });

  // Registrar handlers dos botões em Ferramentas
  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('dt-sync');
    if (btn) btn.addEventListener('click', function () { syncCheck(false); });

    var btnRestore = document.getElementById('dt-sync-restore');
    if (btnRestore) {
      // C) Mostrar o botão somente quando existe cópia de segurança
      function updateRestoreVisibility() {
        var hasBackup = !!(localStorage.getItem('sync:undo-persist') || localStorage.getItem('sync:undo'));
        btnRestore.hidden = !hasBackup;
      }

      // Expor para chamadas externas (ex.: após doUpdate criar novo backup)
      window.syncUpdateRestoreVisibility = updateRestoreVisibility;

      // Verificação inicial
      updateRestoreVisibility();

      btnRestore.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg><span>Restaurar cópia anterior</span>';
      btnRestore.addEventListener('click', function () {
        var hasPersist = !!localStorage.getItem('sync:undo-persist');
        var raw = hasPersist
          ? localStorage.getItem('sync:undo-persist')
          : localStorage.getItem('sync:undo');
        if (!raw) { showToast('Nenhuma cópia anterior encontrada.'); return; }
        var saved;
        try { saved = JSON.parse(raw); } catch(e) { showToast('Cópia anterior corrompida.'); return; }
        if (!Array.isArray(saved) || !saved.length) { showToast('Cópia anterior vazia.'); return; }
        if (typeof window.syncDoUpdate !== 'function') { showToast('syncDoUpdate não disponível.'); return; }

        // Confirmação com data e total de faixas
        var tsKey = hasPersist ? 'sync:undo-persist-ts' : 'sync:undo-ts';
        var tsRaw = localStorage.getItem(tsKey);
        var dateStr = '';
        if (tsRaw) {
          try {
            var d = new Date(+tsRaw);
            dateStr = d.toLocaleDateString('pt-BR') + ' às ' + d.toLocaleTimeString('pt-BR', {hour: '2-digit', minute: '2-digit'});
          } catch(e) {}
        }
        var confirmMsg = 'Restaurar a cópia com ' + saved.length + ' faixas' +
          (dateStr ? ' (salva em ' + dateStr + ')' : '') +
          '?\n\nIsto substituirá a playlist atual.';
        if (!window.confirm(confirmMsg)) return;

        var rows = saved.map(function (t) {
          var row = [t.n, t.title, t.artist, t.album, t.sec || 0, t.date];
          if (t.m) row.push(t.m);
          return row;
        });
        try {
          window.syncDoUpdate(rows);
          showToast('Playlist restaurada da cópia anterior ✓');
        } catch(e) {
          showToast('Erro ao restaurar: ' + (e.message || e));
          return;
        }
        // Atualizar visibilidade após restore bem-sucedido
        updateRestoreVisibility();
      });
    }
  });

})();
