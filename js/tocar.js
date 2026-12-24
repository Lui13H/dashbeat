/* tocar.js — reprodução das faixas do filtro atual */
(function () {
  'use strict';

  /* ── estado interno ── */
  var _sortedR   = [];
  var _card      = null;
  var _actionsEl = null;

  /* ── utilidades ── */
  function shuffleArr(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function getUris(tracks) {
    var uris = [], skipped = 0;
    for (var i = 0; i < tracks.length; i++) {
      var t = tracks[i];
      if (t.m && t.m.id) {
        uris.push(t.m.spotifyUri || ('spotify:track:' + t.m.id));
      } else {
        skipped++;
      }
    }
    return { uris: uris, skipped: skipped };
  }

  async function queueRemaining(uris, token) {
    var failed = 0;
    for (var i = 0; i < uris.length; i++) {
      var ok = await fetch(
        'https://api.spotify.com/v1/me/player/queue?uri=' + encodeURIComponent(uris[i]),
        { method: 'POST', headers: { Authorization: 'Bearer ' + token } }
      ).then(function (r) { return r.ok; }).catch(function () { return false; });
      if (!ok) failed++;
      await new Promise(function (r) { setTimeout(r, 100); });
    }
    return failed;
  }

  async function playTracks(tracks, shuffle) {
    var res = getUris(tracks);
    var skipped = res.skipped;
    var rawUris = res.uris;

    if (skipped > 0 && rawUris.length === 0) {
      if (typeof toast === 'function') toast('Nenhuma faixa do filtro tem ID do Spotify.');
      return;
    }
    if (skipped > 0) {
      var sf = skipped === 1 ? 'faixa' : 'faixas';
      if (typeof toast === 'function') toast(skipped + ' ' + sf + ' sem ID do Spotify foram puladas.');
    }

    var uris = shuffle ? shuffleArr(rawUris) : rawUris;

    if (!window.playFilteredTracks) {
      if (typeof toast === 'function') toast('Funcionalidade de reprodução ainda não disponível.');
      return;
    }

    /* playFilteredTracks cuida de token, 403, 404 e toast de sucesso.
       Passamos false para shuffle pois já embaralhamos a cópia local. */
    await window.playFilteredTracks(uris.slice(0, 100), false);

    /* Enfileirar o excedente (> 100) */
    if (uris.length > 100) {
      var rest = uris.slice(100);
      var tk = null;
      try {
        tk = typeof spotifyUserToken === 'function' ? await spotifyUserToken() : null;
      } catch (e) { tk = null; }

      if (tk) {
        var failed = await queueRemaining(rest, tk);
        if (failed > 0) {
          var suf = failed === 1 ? '' : 's';
          if (typeof toast === 'function') toast(failed + ' faixa' + suf + ' não puderam ser enfileiradas.');
        }
      } else {
        if (typeof toast === 'function')
          toast(rest.length + ' faixas enviadas; as demais não puderam ser enfileiradas.');
      }
    }
  }

  /* ── botões no card ── */
  function ensureActions(card) {
    if (!_actionsEl || !card.contains(_actionsEl)) {
      _actionsEl = document.createElement('div');
      _actionsEl.className = 'tocar-actions';
      card.appendChild(_actionsEl);
    }
    return _actionsEl;
  }

  function renderActions(card, sortedR) {
    var n  = sortedR.length;
    var el = ensureActions(card);
    el.innerHTML = '';

    var _svgPlay = '<svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M2.5 1.5v9l8-4.5-8-4.5z"/></svg>';
    var _svgShuf = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>';
    var btnPlay = document.createElement('button');
    btnPlay.className = 'gbtn tocar-btn-play';
    btnPlay.type = 'button';
    btnPlay.setAttribute('aria-label', 'Tocar estas ' + n + ' faixas em ordem');
    btnPlay.innerHTML = _svgPlay + ' Tocar estas ' + n;
    btnPlay.addEventListener('click', function () { playTracks(sortedR, false); });

    var btnShuf = document.createElement('button');
    btnShuf.className = 'gbtn tocar-btn-shuf';
    btnShuf.type = 'button';
    btnShuf.setAttribute('aria-label', 'Tocar em ordem aleatória');
    btnShuf.title = 'Ordem aleatória';
    btnShuf.innerHTML = _svgShuf;
    btnShuf.addEventListener('click', function () { playTracks(sortedR, true); });

    el.appendChild(btnPlay);
    el.appendChild(btnShuf);
  }

  function addDataIdx(card) {
    card.querySelectorAll(
      '#filtered-list-body .fl-row, #filtered-list-body .fl-large-row'
    ).forEach(function (row, i) {
      row.dataset.idx = i;
      if (!row.hasAttribute('tabindex')) row.setAttribute('tabindex', '0');
    });
  }

  /* ── highlight da faixa tocando ── */
  function updatePlayingHighlight(id) {
    if (!_card) return;
    _card.querySelectorAll('.tocar-playing').forEach(function (el) {
      el.classList.remove('tocar-playing');
    });
    if (!id || !_sortedR.length) return;
    for (var i = 0; i < _sortedR.length; i++) {
      var t = _sortedR[i];
      if (t.m && t.m.id === id) {
        var row = _card.querySelector('[data-idx="' + i + '"]');
        if (row) row.classList.add('tocar-playing');
        break;
      }
    }
  }

  /* ── API pública ── */

  /**
   * Chamado pelo coordenador no final de renderFilteredList(R).
   * @param {Element} card    - #filtered-list-card
   * @param {Array}   sortedR - faixas na ordem visível
   */
  window.tocarOnRender = function (card, sortedR) {
    _card    = card;
    _sortedR = sortedR || [];

    if (!_sortedR.length) {
      if (_actionsEl && _actionsEl.parentNode) { _actionsEl.remove(); }
      _actionsEl = null;
      return;
    }

    renderActions(card, _sortedR);
    addDataIdx(card);
    updatePlayingHighlight(window.nowPlayingId || null);
  };

  /**
   * Chamado pelo coordenador no poll() de initNowPlaying quando o ID muda.
   * @param {string|null} id - Spotify track ID atual (ou null)
   */
  window.tocarNowPlayingChanged = function (id) {
    updatePlayingHighlight(id);
  };

  /* ── delegar clique na capa / título → play daquela faixa ── */
  document.addEventListener('click', function (e) {
    /* Coração tem handler próprio em script.js — não interferir */
    if (e.target.closest('.fv-hrt, .hrt-btn')) return;

    var tgt = e.target.closest(
      '.dec-tl-cov, .dec-tl-nm, .fl-large-cov, .fl-large-nm'
    );
    if (!tgt) return;

    var row = tgt.closest('[data-idx]');
    if (!row) return;

    if (!row.closest('#filtered-list-body') || !_sortedR.length) return;

    var idx = parseInt(row.dataset.idx, 10);
    if (isNaN(idx)) return;

    playTracks(_sortedR.slice(idx), false);
  });

  /* ── teclado: Enter em item focalizado → play daquela faixa ── */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter') return;
    var focused = document.activeElement;
    if (!focused || !focused.closest) return;

    var row = focused.closest('[data-idx]');
    if (!row || !row.closest('#filtered-list-body') || !_sortedR.length) return;

    var idx = parseInt(row.dataset.idx, 10);
    if (isNaN(idx)) return;

    e.preventDefault();
    playTracks(_sortedR.slice(idx), false);
  });

  /* ── botão compacto ao lado de #dt-clear ── */
  function injectCompactBtn() {
    if (document.getElementById('tocar-clear-compact')) return;
    var clearBtn = document.getElementById('dt-clear');
    if (!clearBtn) return;

    var btn = document.createElement('button');
    btn.id        = 'tocar-clear-compact';
    /* classe clr-btn: o renderFilters de script.js mostra/oculta via .clr-btn */
    btn.className = 'dbtn clr-btn tocar-compact-btn';
    btn.type      = 'button';
    btn.setAttribute('aria-label', 'Tocar faixas do filtro atual');
    btn.hidden    = true; /* começa oculto igual ao #dt-clear */
    btn.innerHTML =
      '<svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M2.5 1.5v9l8-4.5-8-4.5z"/></svg>' +
      '<span class="tocar-compact-txt"> Tocar filtro</span>';

    btn.addEventListener('click', function () {
      if (_sortedR.length) playTracks(_sortedR, false);
    });

    clearBtn.insertAdjacentElement('afterend', btn);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectCompactBtn);
  } else {
    injectCompactBtn();
  }

})();
