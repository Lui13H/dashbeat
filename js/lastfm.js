(function () {
  'use strict';
  const CACHE_K = 'catalogo-musical:mb-track-genres';
  let _cache = {};
  try { _cache = JSON.parse(localStorage.getItem(CACHE_K) || '{}'); } catch(e){}
  const saveCache = () => { try{ localStorage.setItem(CACHE_K, JSON.stringify(_cache)); }catch(e){} };
  const nk = (a, t) => `${(a||'').trim().toLowerCase()}|${(t||'').trim().toLowerCase()}`;

  /* tags que não são gênero */
  const SKIP_RX = /^(\d{2,4}s?|seen live|favorites?|favourites?|loved?|good|great|amazing|awesome|beautiful|classic|best|all|under \d+ listeners|(north |south |east |west )?(american|british|german|swedish|finnish|norwegian|australian|canadian|french|japanese|dutch|italian|spanish|polish|danish|greek|irish|chinese|korean|brazilian)|male vocalists?|female vocalists?|singer.?songwriter|check$)$/i;
  function isGenreTag(name){
    if(!name) return false;
    const n = name.trim();
    return !SKIP_RX.test(n) && n.length <= 40;
  }

  async function mbGet(url){
    try{
      const r = await fetch(url, { headers: { Accept: 'application/json' } });
      if(!r.ok) return null;
      return r.json();
    } catch(e){ return null; }
  }

  async function fetchOne(artist, title){
    const k = nk(artist, title);
    if(k in _cache) return _cache[k];

    /* 1) busca o recording */
    const q = encodeURIComponent(`recording:"${title.replace(/"/g,'')}" AND artistname:"${artist.replace(/"/g,'')}"`);
    const search = await mbGet(`https://musicbrainz.org/ws/2/recording/?query=${q}&fmt=json&limit=3`);
    if(!search || !search.recordings || !search.recordings.length){
      _cache[k] = null; saveCache(); return null;
    }
    const mbid = search.recordings[0].id;

    /* 2) busca as tags (aguarda 1.1s para respeitar o rate limit do MusicBrainz) */
    await new Promise(res => setTimeout(res, 1100));
    const rec = await mbGet(`https://musicbrainz.org/ws/2/recording/${mbid}?inc=tags&fmt=json`);
    const rawTags = rec && rec.tags ? rec.tags.filter(t => isGenreTag(t.name)) : [];

    if(!rawTags.length){ _cache[k] = null; saveCache(); return null; }

    const total = rawTags.reduce((s, t) => s + (t.count || 1), 0);
    const result = rawTags
      .sort((a, b) => (b.count||1) - (a.count||1))
      .slice(0, 5)
      .map(t => ({ genre: t.name, pct: Math.round(((t.count||1)/total)*100) }));

    _cache[k] = result; saveCache();
    return result;
  }

  /* ---- aplica cache já existente ao carregar ---- */
  setTimeout(() => {
    if(typeof T === 'undefined') return;
    let changed = false;
    for(const t of T){
      if(t._lfm) continue;
      const r = _cache[nk(t.artist, t.title)];
      if(r && r.length){
        t.lfmPcts = r; t.ge = r.map(p => p.genre); t.genre = t.ge.join(', '); t._lfm = true;
        changed = true;
      }
    }
    if(changed && typeof render === 'function') render();
  }, 300);

  /* ---- atualiza o elemento após busca ---- */
  async function analyzeTrack(t, btn){
    btn.disabled = true; btn.textContent = '…';
    const inCard = btn.classList.contains('fl-lfm-btn');
    const result = await fetchOne(t.artist, t.title);

    /* após o await, o btn original pode estar fora do DOM (re-render durante a busca) */
    const liveBtn = document.querySelector(`.lfm-analyze-btn[data-lfm-n="${t.n}"]`) || btn;

    if(result && result.length){
      /* só atualiza t.ge depois de confirmar resultado, para não contaminar os gráficos globais */
      t.lfmPcts = result; t.ge = result.map(p => p.genre); t.genre = t.ge.join(', '); t._lfm = true;
      saveCache();
      if(inCard){
        const chip = document.createElement('span');
        chip.className = 'fl-genre-chip'; chip.textContent = result[0].genre;
        liveBtn.replaceWith(chip);
      } else {
        const td = liveBtn.closest('td');
        if(td) td.innerHTML = result.map(p=>`<span class="lfm-chip">${p.genre}<small>${p.pct}%</small></span>`).join('');
      }
    } else {
      liveBtn.disabled = false; liveBtn.textContent = 'mb';
      liveBtn.title = 'Sem dados no MusicBrainz para esta faixa';
    }
  }

  /* ---- delegação de clique ---- */
  document.addEventListener('click', e => {
    const btn = e.target.closest('.lfm-analyze-btn');
    if(!btn) return;
    e.stopPropagation();
    const n = +btn.dataset.lfmN;
    const t = typeof T !== 'undefined' ? T.find(x => x.n === n) : null;
    if(!t) return;
    analyzeTrack(t, btn);
  });

})();
