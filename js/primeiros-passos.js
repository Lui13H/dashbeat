/* ===== PRIMEIROS PASSOS v5.35 ===== */
/* Exibe tela de boas-vindas para usuário sem catálogo pessoal.
   Sem login → botão "Entrar com Spotify".
   Com login  → grade de playlists para escolher qual analisar.
   Quem já tem catálogo não vê nada daqui.
*/
(function initPrimeirosPassos() {
  'use strict';

  /* ── utilitários ── */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }

  /* ── verificar se usuário já tem catálogo ── */
  function hasCatalog() {
    try { return !!localStorage.getItem('catalogo-musical:v1'); } catch (e) { return false; }
  }
  function hasOAuth() {
    try {
      const o = JSON.parse(localStorage.getItem('catalogo-musical:spotify-oauth') || 'null');
      return !!(o && o.access_token);
    } catch (e) { return false; }
  }

  /* ── overlay HTML ── */
  function buildOverlay(mode) {
    // mode: 'login' | 'picker'
    const overlay = document.createElement('div');
    overlay.id = 'pp-overlay';
    overlay.className = 'pp-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', mode === 'login' ? 'Entrar no Painel Musical' : 'Escolher playlist');
    return overlay;
  }

  /* ── tela: sem login ── */
  function buildLoginScreen() {
    const overlay = buildOverlay('login');
    overlay.innerHTML = `
      <div class="pp-box">
        <svg class="pp-logo" width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="14" fill="hsla(var(--h),60%,55%,.18)"/>
          <path d="M14 30 L24 18 L34 30" stroke="var(--accent-fill)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="24" cy="33" r="2.5" fill="var(--accent-fill)"/>
        </svg>
        <h1 class="pp-title">Painel Musical</h1>
        <p class="pp-desc">Analise qualquer playlist do Spotify em segundos: gêneros, datas, artistas e mais.</p>
        <button type="button" class="pp-spotify-btn" id="pp-login-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="12" fill="#1DB954"/>
            <path d="M17.5 16.5c-.3 0-.5-.1-.7-.2-2-1.2-4.4-1.5-7.3-.8-.3.1-.6-.1-.7-.4-.1-.3.1-.6.4-.7 3.2-.7 5.9-.4 8.1.9.3.2.4.5.2.8-.1.2-.3.4-.6.4zm1-2.6c-.3 0-.6-.1-.8-.3-2.3-1.4-5.7-1.8-8.4-1-.3.1-.7-.1-.8-.4-.1-.3.1-.7.4-.8 3-.9 6.9-.4 9.5 1.2.3.2.4.6.2.9-.2.2-.5.4-.8.4zm.1-2.7c-2.7-1.6-7.2-1.7-9.8-1-.4.1-.8-.1-.9-.5-.1-.4.1-.8.5-.9 2.9-.9 7.9-.7 11 1.1.4.2.5.6.3 1-.3.3-.7.4-1.1.3z" fill="white"/>
          </svg>
          Entrar com o Spotify
        </button>
      </div>`;
    overlay.querySelector('#pp-login-btn').addEventListener('click', () => {
      if (typeof openPlaylistAuthModal === 'function') openPlaylistAuthModal();
    });
    return overlay;
  }

  /* ── tela: escolher playlist ── */
  function buildPickerScreen() {
    const overlay = buildOverlay('picker');
    overlay.innerHTML = `
      <div class="pp-box pp-box--wide">
        <h1 class="pp-heading">Qual playlist você quer analisar?</h1>
        <div class="pp-search-wrap">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <circle cx="6.5" cy="6.5" r="4.5" stroke="currentColor" stroke-width="1.4"/>
            <path d="M10.5 10.5 L14 14" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
          </svg>
          <input type="search" class="pp-search-inp" id="pp-search" placeholder="Buscar playlist…" autocomplete="off" aria-label="Buscar playlist por nome">
        </div>
        <div class="pp-pl-grid" id="pp-pl-grid" role="list">
          <div class="pp-state" id="pp-state" role="status" aria-live="polite">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true" style="display:block;margin:0 auto 8px">
              <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" opacity=".25"/>
              <path d="M12 2a10 10 0 0 1 10 10" stroke="var(--accent-fill)" stroke-width="2" stroke-linecap="round">
                <animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur="1s" repeatCount="indefinite"/>
              </path>
            </svg>
            Carregando suas playlists…
          </div>
        </div>
      </div>`;
    return overlay;
  }

  /* ── renderizar grade de playlists ── */
  function renderGrid(playlists, grid, stateEl) {
    if (!playlists || playlists.length === 0) {
      stateEl.textContent = 'Nenhuma playlist encontrada.';
      return;
    }
    stateEl.hidden = true;
    playlists.forEach(pl => {
      const card = document.createElement('div');
      card.className = 'pp-pl-card';
      card.setAttribute('role', 'listitem');
      card.setAttribute('tabindex', '0');
      card.dataset.id   = pl.id;
      card.dataset.name = pl.name;
      const img = (pl.images && pl.images[0]) ? pl.images[0].url : '';
      const total = pl.items?.total ?? pl.tracks?.total ?? pl.track_count ?? 0;
      card.innerHTML = `
        <div class="pp-pl-cover" role="img" aria-label="${_esc(pl.name)}" style="${img ? `background-image:url('${_esc(img)}')` : ''}"></div>
        <div class="pp-pl-name">${_esc(pl.name)}</div>
        <div class="pp-pl-cnt">${total} música${total !== 1 ? 's' : ''}</div>`;
      card.addEventListener('click', () => analyzePlaylist(pl.id, pl.name, card.closest('.pp-overlay')));
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); analyzePlaylist(pl.id, pl.name, card.closest('.pp-overlay')); }
      });
      grid.appendChild(card);
    });
  }

  function _esc(s) {
    if (!s) return '';
    return String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  }

  /* ── filtrar grade por busca ── */
  function wireSearch(searchInp, grid) {
    if (!searchInp) return;
    searchInp.addEventListener('input', () => {
      const q = searchInp.value.trim().toLowerCase();
      grid.querySelectorAll('.pp-pl-card').forEach(card => {
        const name = (card.dataset.name || '').toLowerCase();
        card.hidden = q.length > 0 && !name.includes(q);
      });
    });
  }

  /* ── analisar playlist ── */
  function analyzePlaylist(id, name, overlay) {
    // Fechar overlay antes de chamar a análise
    dismissOverlay(overlay);
    // Garantir que o painel npm esteja aberto
    if (window.openOrStartNpPage) {
      try { window.openOrStartNpPage(); } catch (e) {}
    }
    // Iniciar análise (mostra o modal de ordem internamente)
    if (window.npmAnalyzePlaylistInPanel) {
      window.npmAnalyzePlaylistInPanel(id, name);
    }
  }

  /* ── fechar overlay ── */
  function dismissOverlay(overlay) {
    if (!overlay) return;
    overlay.style.opacity = '0';
    overlay.style.pointerEvents = 'none';
    overlay.style.transition = 'opacity .25s ease';
    setTimeout(() => { overlay.remove(); }, 300);
  }

  /* ── observar quando catálogo é criado (evita overlay preso) ── */
  function watchCatalogCreation(overlay) {
    const KEY = 'catalogo-musical:v1';
    function checkKey() {
      if (hasCatalog()) dismissOverlay(overlay);
    }
    window.addEventListener('storage', e => { if (e.key === KEY) checkKey(); });
    // Também observar o banner de filtro — aparece após analisar com sucesso
    const banner = document.getElementById('pl-filter-banner');
    if (banner) {
      const obs = new MutationObserver(() => {
        if (!banner.hidden && banner.offsetParent !== null) dismissOverlay(overlay);
      });
      obs.observe(banner, { attributes: true, attributeFilter: ['hidden', 'style', 'class'] });
      obs.observe(banner.parentElement || document.body, { childList: false, subtree: false, attributes: true });
    }
  }

  /* ── buscar playlists do Spotify ── */
  async function fetchSpotifyPlaylists() {
    const token = await spotifyUserToken();
    if (!token) return null;
    const all = [];
    let url = 'https://api.spotify.com/v1/me/playlists?limit=50';
    for (let page = 0; page < 10 && url; page++) {
      const r = await fetch(url, { headers: { Authorization: 'Bearer ' + token } });
      if (r.status === 401) return { expired: true };
      if (!r.ok) return { err: r.status };
      const j = await r.json();
      if (!j || !Array.isArray(j.items)) break;
      j.items.forEach(item => { if (item && item.id) all.push(item); });
      url = j.next || null;
    }
    return all;
  }

  /* ── estado de erro ── */
  function showState(stateEl, msg, retryFn) {
    stateEl.hidden = false;
    stateEl.innerHTML = `<span>${_esc(msg)}</span>`;
    if (retryFn) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'npm-pl-retry-btn';
      btn.textContent = 'Tentar de novo';
      btn.addEventListener('click', retryFn);
      stateEl.appendChild(btn);
    }
  }

  /* ── inicializar picker ── */
  async function initPickerScreen(overlay) {
    const grid     = overlay.querySelector('#pp-pl-grid');
    const stateEl  = overlay.querySelector('#pp-state');
    const searchInp = overlay.querySelector('#pp-search');

    if (!grid || !stateEl) return;

    async function load() {
      stateEl.hidden = false;
      stateEl.textContent = '';

      // Spinner acessível
      stateEl.innerHTML = `
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true" style="display:block;margin:0 auto 8px">
          <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2" opacity=".25"/>
          <path d="M12 2a10 10 0 0 1 10 10" stroke="var(--accent-fill)" stroke-width="2" stroke-linecap="round">
            <animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur="1s" repeatCount="indefinite"/>
          </path>
        </svg>
        Carregando suas playlists…`;

      // Remover cards anteriores
      grid.querySelectorAll('.pp-pl-card').forEach(c => c.remove());

      let result;
      try {
        result = await fetchSpotifyPlaylists();
      } catch (err) {
        const offline = !navigator.onLine || (err instanceof TypeError && /fetch|network/i.test(err.message));
        showState(stateEl, offline ? 'Sem conexão com a internet. Verifique e tente novamente.' : 'Não foi possível carregar as playlists.', load);
        return;
      }

      if (!result) {
        showState(stateEl, 'Faça login com o Spotify para ver suas playlists.', null);
        return;
      }
      if (result.expired) {
        showState(stateEl, 'Sua sessão expirou. Recarregue a página para entrar novamente.', () => (typeof window.safeReload === 'function' ? window.safeReload('session-expired') : location.reload()));
        return;
      }
      if (result.err) {
        showState(stateEl, `Erro ao carregar playlists (${result.err}). Tente novamente.`, load);
        return;
      }
      if (!Array.isArray(result) || result.length === 0) {
        showState(stateEl, 'Você não tem playlists no Spotify ainda.', null);
        return;
      }

      renderGrid(result, grid, stateEl);
      wireSearch(searchInp, grid);
    }

    await load();
  }

  /* ── ponto de entrada ── */
  async function main() {
    // Não fazer nada se o usuário já tem catálogo
    if (hasCatalog()) return;

    const loggedIn = hasOAuth();
    const overlay  = loggedIn ? buildPickerScreen() : buildLoginScreen();
    document.body.appendChild(overlay);
    watchCatalogCreation(overlay);

    if (loggedIn) {
      await initPickerScreen(overlay);
    }
  }

  /* ── aguardar boot da aplicação ── */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      (window._readyPromise || Promise.resolve()).then(main).catch(() => {});
    });
  } else {
    (window._readyPromise || Promise.resolve()).then(main).catch(() => {});
  }

  /* ======================================================
   * MÓDULO: Patches pós-boot (NPM card + mobile)
   * Roda após a aplicação terminar de inicializar.
   * ====================================================== */

  /* ── total real do catálogo (do localStorage, não a view filtrada) ── */
  function _catalogCount() {
    try {
      const raw = localStorage.getItem('catalogo-musical:v1');
      if (!raw) return 0;
      const data = JSON.parse(raw);
      return Array.isArray(data?.rows) ? data.rows.length : 0;
    } catch (e) { return 0; }
  }

  /* ── verifica se há filtro de playlist ativo ── */
  function _isFilterActive() {
    const banner = document.getElementById('pl-filter-banner');
    return !!(banner && !banner.hidden && banner.offsetParent !== null);
  }

  /* ── patcha cartão catálogo no npm-pl-list-view ── */
  function _patchNpmCatalogCard(container) {
    container.querySelectorAll('.npm-pl-catalog').forEach(el => {
      // flag por instância: se o estado mudou, re-patcha
      const filterOn = _isFilterActive();
      const stateKey = filterOn ? 'filter' : 'full';
      if (el.dataset.pp535 === stateKey) return;
      el.dataset.pp535 = stateKey;

      const count = _catalogCount();

      // Atualizar contagem com total real do catálogo
      const cntEl = el.querySelector('.npm-pl-cnt, .npm-pl-card-cnt');
      if (cntEl) {
        cntEl.textContent = `${count} músicas`;
      }

      // Remover badge ou botão anterior (re-render limpo)
      el.querySelectorAll('.pp-active-badge, .pp-ver-tudo-btn').forEach(n => n.remove());

      const nameEl = el.querySelector('.npm-pl-name, .npm-pl-card-name');

      if (!filterOn) {
        // Catálogo inteiro está no painel: mostrar marca "No painel agora"
        if (nameEl) {
          const badge = document.createElement('span');
          badge.className = 'pp-active-badge';
          badge.textContent = 'No painel agora';
          nameEl.appendChild(badge);
        }
      } else {
        // Filtro ativo: adicionar botão "Ver tudo"
        const btn = document.createElement('button');
        btn.className = 'npm-pl-analyze-btn pp-ver-tudo-btn';
        btn.type = 'button';
        btn.textContent = 'Ver tudo';
        btn.setAttribute('aria-label', 'Ver catálogo inteiro no painel');
        btn.addEventListener('click', e => {
          e.stopPropagation();
          if (window.clearPlaylistFilter) window.clearPlaylistFilter();
          if (window.closeNpPage) window.closeNpPage();
        });

        if (el.classList.contains('npm-pl-card')) {
          // Grade: botão full-width na parte inferior do card
          btn.className = 'npm-pl-analyze-btn npm-pl-analyze-btn--card pp-ver-tudo-btn';
          const body = el.querySelector('.npm-pl-card-body');
          if (body) body.appendChild(btn); else el.appendChild(btn);
        } else {
          // Lista: inserir antes do botão ▶
          const openBtn = el.querySelector('.npm-pl-open-btn');
          if (openBtn) el.insertBefore(btn, openBtn); else el.appendChild(btn);
        }
      }
    });

    // Badge "No painel agora" na playlist ativa (quando filtro está ativo); limpar ao desativar
    if (!filterOn) {
      container.querySelectorAll('.npm-pl-row:not(.npm-pl-catalog) .pp-active-badge, .npm-pl-card:not(.npm-pl-catalog) .pp-active-badge').forEach(n => n.remove());
    }
    if (filterOn && window._syncPlFilterName) {
      const activeName = window._syncPlFilterName;
      container.querySelectorAll('.npm-pl-row:not(.npm-pl-catalog), .npm-pl-card:not(.npm-pl-catalog)').forEach(row => {
        row.querySelectorAll('.pp-active-badge').forEach(n => n.remove());
        if (row.dataset.name === activeName) {
          const nameEl = row.querySelector('.npm-pl-name, .npm-pl-card-name');
          if (nameEl) {
            const badge = document.createElement('span');
            badge.className = 'pp-active-badge';
            badge.textContent = 'No painel agora';
            nameEl.appendChild(badge);
          }
        }
      });
    }
  }

  /* ── iniciar observer no npm-pl-list-view ── */
  function _initNpmCatalogPatch() {
    const listView = document.getElementById('npm-pl-list-view');
    if (!listView) return;

    _patchNpmCatalogCard(listView);

    const obs = new MutationObserver(() => _patchNpmCatalogCard(listView));
    obs.observe(listView, { childList: true, subtree: true });

    // Re-patchar quando o banner de filtro mudar
    const banner = document.getElementById('pl-filter-banner');
    if (banner) {
      const bannerObs = new MutationObserver(() => {
        // limpar flag para forçar re-patch
        listView.querySelectorAll('.npm-pl-catalog[data-pp535]').forEach(el => {
          delete el.dataset.pp535;
        });
        _patchNpmCatalogCard(listView);
      });
      bannerObs.observe(banner, { attributes: true, attributeFilter: ['hidden', 'style', 'class'] });
    }
    // Re-patchar quando filtro de playlist muda (badge "No painel agora")
    window.addEventListener('pl:filter-change', () => _patchNpmCatalogCard(listView));
  }

  /* ── monkey-patch de openOrStartNpPage: mobile abre na lista ── */
  function _patchMobileNpPage() {
    const _origOpen = window.openOrStartNpPage;
    if (!_origOpen) return;
    window.openOrStartNpPage = async function openOrStartNpPageMobile() {
      const result = await _origOpen.apply(this, arguments);
      // Em mobile, se a lista (npm-right) ficou oculta, mostrar ela
      if (window.innerWidth < 768) {
        const npmRight = document.getElementById('npm-right');
        if (npmRight && npmRight.classList.contains('npm-col-hidden')) {
          const listTab = document.querySelector('.npm-mtab[data-col="right"]');
          if (listTab) { listTab.click(); return result; }
          // fallback direto
          const npmLeft = document.getElementById('npm-left');
          if (npmLeft) npmLeft.classList.add('npm-col-hidden');
          npmRight.classList.remove('npm-col-hidden');
        }
      }
      return result;
    };
  }

  /* ── iniciar patches após boot ── */
  function _initPatches() {
    _initNpmCatalogPatch();
    _patchMobileNpPage();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      (window._readyPromise || Promise.resolve()).then(_initPatches).catch(() => {});
    });
  } else {
    (window._readyPromise || Promise.resolve()).then(_initPatches).catch(() => {});
  }

})();
