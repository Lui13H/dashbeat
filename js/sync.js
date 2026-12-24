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

    const parts = [];
    if (diff.added.length)      parts.push(`+${diff.added.length}`);
    if (diff.removed.length)    parts.push(`-${diff.removed.length}`);
    if (diff.changed.length)    parts.push(`~${diff.changed.length} mudança${diff.changed.length > 1 ? 's' : ''}`);
    if (diff.dupes && diff.dupes.length) parts.push(`${diff.dupes.length} duplicada${diff.dupes.length > 1 ? 's' : ''} no Spotify`);
    if (diff.localDupes && diff.localDupes.length) parts.push(`${diff.localDupes.length} repetida${diff.localDupes.length > 1 ? 's' : ''} no painel`);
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

    if (diff.changed.length) {
      html += `<div class="sync-diff-section">
        <div class="sync-diff-section-title">Mudanças de metadados (${diff.changed.length})</div>
        <ul class="sync-diff-list">`;
      diff.changed.forEach(function (t) {
        const changes = t.changes.join(' · ');
        html += `<li class="sync-diff-item sync-diff-changed">
          <strong>${esc(t.title)}</strong>
          <div class="sync-diff-meta">${esc(t.artist)} — ${esc(changes)}</div>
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

    // Trava C: detectar remoção em massa (>20%)
    var localRows = window._syncRows || [];
    var massRemoval = isMassRemoval(diff, localRows);
    var removedPct = localRows.length ? Math.round(diff.removed.length / localRows.length * 100) : 0;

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

    // Registrar também no histórico permanente (não expira)
    try { localStorage.setItem('sync:undo-persist', undoData); } catch(e) {}

    if (typeof window.syncDoUpdate === 'function') {
      try {
        window.syncDoUpdate(diff.spotifyRows);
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
    const changed = [];
    for (const [id, localList] of localById) {
      if (!spUnique.has(id)) continue;
      const sp = spUnique.get(id);
      const spYear = extractYear(sp.album ? sp.album.release_date : '');
      const spAlbum = sp.album ? sp.album.name : '';

      for (const row of localList) {
        const changes = [];
        const localYear = String(row.date || '').slice(0, 4);
        if (spYear && localYear && spYear !== localYear) {
          changes.push(`ano: ${localYear} → ${spYear}`);
        }
        if (spAlbum && norm(spAlbum) !== norm(row.album || '')) {
          changes.push(`álbum: "${row.album}" → "${spAlbum}"`);
        }
        if (changes.length) {
          changed.push({
            id,
            title: row.title,
            artist: row.artist,
            changes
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

    // Construir spotifyRows no formato [n, title, artist, album, sec, date, {m}]
    // Mantendo os dados locais onde possível (preserva sec, dados pessoais etc.)
    // Este array é passado para syncDoUpdate para substituição completa
    let n = 1;
    const spotifyRows = spTracks.map(function (t) {
      const spArtist = (t.artists || []).map(a => a.name).join(', ');
      const spAlbum = t.album ? t.album.name : '';
      const spYear = extractYear(t.album ? t.album.release_date : '');
      const spSec = t.duration_ms ? Math.round(t.duration_ms / 1000) : 0;

      // Tentar recuperar dados locais para preservar sec, etc.
      let localRow = localById.get(t.id) ? localById.get(t.id)[0] : null;
      const sec = (localRow && localRow.sec) ? localRow.sec : spSec;

      const row = [n++, t.name, spArtist, spAlbum, sec, spYear, { id: t.id }];
      return row;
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

  async function syncCheck(isAuto) {
    if (typeof window.spotifyUserToken !== 'function') {
      if (!isAuto) showToast('Função spotifyUserToken não disponível.');
      return;
    }

    let token;
    try {
      token = await window.spotifyUserToken();
    } catch (e) {
      if (!isAuto) showToast('Erro ao obter token do Spotify: ' + (e.message || e));
      return;
    }

    if (!token) {
      if (!isAuto) showToast('Faça login no Spotify para verificar mudanças.');
      return;
    }

    // Tentar obter o ID da playlist
    var playlistId = (typeof state !== 'undefined' && state.playlistSpId) ? state.playlistSpId : null;

    if (!playlistId) {
      var filterName = window._syncPlFilterName || null;
      if (!filterName) {
        if (!isAuto) showToast('Nenhuma playlist ativa no painel.');
        return;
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
        else sessionStorage.removeItem('sync:checked'); // deixa tentar na próxima abertura
        return;
      }
    }

    var localRows = window._syncRows;
    if (!localRows || !localRows.length) {
      if (!isAuto) showToast('Os dados do painel ainda não foram carregados.');
      return;
    }

    if (!isAuto) showToast('Verificando playlist no Spotify…');

    var fetchResult;
    try {
      fetchResult = await fetchAllSpotifyTracks(token, playlistId);
    } catch (e) {
      showToast(e.message || 'Erro ao buscar a playlist no Spotify.');
      return;
    }

    var spTracks = fetchResult.tracks;
    var expectedTotal = fetchResult.expectedTotal;
    var skippedCount = fetchResult.skippedCount;

    // Trava B: lista vazia
    if (!spTracks.length && (expectedTotal === null || expectedTotal > 0)) {
      showToast('Não consegui ler nenhuma faixa da playlist. Nada foi alterado.');
      return;
    }

    // Trava A: total não bate (página faltando ou resposta incompleta)
    if (typeof expectedTotal === 'number' && spTracks.length + skippedCount < expectedTotal) {
      var got = spTracks.length + skippedCount, exp = expectedTotal;
      console.warn('[sync] total incompleto: lido ' + got + ', esperado ' + exp);
      showToast('Não consegui ler a playlist inteira (' + got + '/' + exp + '). Nada foi alterado.');
      return;
    }

    var diff = buildDiff(localRows, spTracks);
    var hasDiff = diff.added.length || diff.removed.length || diff.changed.length || diff.dupes.length || diff.localDupes.length;

    if (!hasDiff) {
      if (!isAuto) showToast('Playlist está atualizada ✓');
      return;
    }

    showBanner(diff);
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
      sessionStorage.setItem('sync:checked', '1');
      syncCheck(true);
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
      btnRestore.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg><span>Restaurar cópia anterior</span>';
      btnRestore.addEventListener('click', function () {
        var raw = localStorage.getItem('sync:undo-persist') || localStorage.getItem('sync:undo');
        if (!raw) { showToast('Nenhuma cópia anterior encontrada.'); return; }
        var saved;
        try { saved = JSON.parse(raw); } catch(e) { showToast('Cópia anterior corrompida.'); return; }
        if (!Array.isArray(saved) || !saved.length) { showToast('Cópia anterior vazia.'); return; }
        if (typeof window.syncDoUpdate !== 'function') { showToast('syncDoUpdate não disponível.'); return; }
        var rows = saved.map(function (t) {
          var row = [t.n, t.title, t.artist, t.album, t.sec || 0, t.date];
          if (t.m) row.push(t.m);
          return row;
        });
        try { window.syncDoUpdate(rows); showToast('Playlist restaurada da cópia anterior ✓'); }
        catch(e) { showToast('Erro ao restaurar: ' + (e.message || e)); }
      });
    }
  });

})();
