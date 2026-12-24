/* meustop.js — Task 54.5: página "Meu Top" com histórico de escuta do Spotify */
(function(){
'use strict';

const CACHE_SHORT  = 'catalogo-musical:sp-top-short';
const CACHE_MEDIUM = 'catalogo-musical:sp-top-medium';
const CACHE_LONG   = 'catalogo-musical:sp-top-long';
const CACHE_RECENT = 'catalogo-musical:sp-recent-v2';
const HIST_KEY     = 'catalogo-musical:sp-hist';
const HIST_MAX     = 200;
const TTL_SHORT    = 24 * 3600 * 1000;
const TTL_MEDIUM   =  7 * 24 * 3600 * 1000;
const TTL_LONG     = 30 * 24 * 3600 * 1000;
const TTL_RECENT   =  1 * 3600 * 1000;

let _isOpen    = false;
let _mtOpenScrollY = 0;
let _tab       = 'short'; // short | medium | long
let _d         = {};      // {short, medium, long, recent}
let _loading   = false;
let _pg        = null;    // page element (created lazily)
let _snapIdx   = {short:null,medium:null,long:null}; // null=live, N=index in snapshot list
let _liveTimer  = null;   // auto-refresh interval when listening
let _lastLoad   = 0;      // timestamp of last load() call

const LIVE_INTERVAL  = 5 * 60 * 1000; // 5 minutes
const REOPEN_COOLDOWN = 2 * 60 * 1000; // 2 minutes

/* ---- cache ---- */
function cLoad(key){ try{ const s=JSON.parse(localStorage.getItem(key)||'null'); if(s&&s.ts&&s.data) return s; }catch(e){} return null; }
function cSave(key,data){ try{ localStorage.setItem(key,JSON.stringify({ts:Date.now(),data})); }catch(e){} }
function cValid(key,ttl){ const c=cLoad(key); return c&&(Date.now()-c.ts<ttl)?c.data:null; }
function cClear(key){ try{ localStorage.removeItem(key); }catch(e){} }

/* ---- snapshots ---- */
const SNAP_STORE={short:'mt_snaps_m',medium:'mt_snaps_6m',long:'mt_snaps_y'};
const SNAP_MAX={short:36,medium:24,long:12};
const PT_MF=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const PT_MS=['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];

function snapPeriodKey(range){
  const n=new Date(),y=n.getFullYear(),m=String(n.getMonth()+1).padStart(2,'0');
  if(range==='short')  return `${y}-${m}`;
  if(range==='medium') return `${y}-${m}`;
  if(range==='long')   return `${y}`;
}

function snapFmtKey(range,key){
  if(range==='short'){ const[y,mo]=key.split('-'); return `${PT_MF[+mo-1]} ${y}`; }
  if(range==='medium'){ const[y,mo]=key.split('-'); return `6 meses · ${PT_MS[+mo-1]}/${y}`; }
  if(range==='long') return key;
  return key;
}

function snapLoadAll(range){ try{return JSON.parse(localStorage.getItem(SNAP_STORE[range])||'{}')}catch{return{}} }

function snapSave(range,data){
  if(!data) return;
  const key=snapPeriodKey(range);
  const all=snapLoadAll(range);
  if(all[key]) return; // already saved this period
  const slim=arr=>(arr||[]).slice(0,10).map(t=>({
    id:t.id,name:t.name,
    artists:(t.artists||[]).map(a=>({name:a.name})),
    album:{images:(t.album?.images||[]).slice(0,1)},
    images:(t.images||[]).slice(0,1),
    external_urls:t.external_urls,
    genres:(t.genres||[]).slice(0,2),
    _cnt:t._cnt
  }));
  all[key]={tracks:slim(data.tracks),artists:slim(data.artists),savedAt:new Date().toISOString()};
  const sorted=Object.keys(all).sort();
  while(sorted.length>SNAP_MAX[range]) delete all[sorted.shift()];
  try{localStorage.setItem(SNAP_STORE[range],JSON.stringify(all))}catch{}
}

function snapGetList(range){
  const all=snapLoadAll(range);
  return Object.keys(all).sort().map(k=>({key:k,...all[k]}));
}

function buildSnapNav(range){
  if(range==='long') return '';
  const snaps=snapGetList(range);
  const idx=_snapIdx[range]; // null=live
  if(!snaps.length) return '';
  const liveKey=snapPeriodKey(range);
  const liveLbl=snapFmtKey(range,liveKey)+' · Atual';
  const curLbl=idx===null?liveLbl:snapFmtKey(range,snaps[idx].key);
  const hasOlder=idx===null?snaps.length>0:idx>0;
  const hasNewer=idx!==null;
  return `<div class="mt-snap-nav">
    <button class="mt-snap-btn" data-snap="older"${hasOlder?'':' disabled'}>‹</button>
    <span class="mt-snap-lbl">${curLbl}</span>
    <button class="mt-snap-btn" data-snap="newer"${hasNewer?'':' disabled'}>›</button>
  </div>`;
}

/* ---- spotify fetch ---- */
async function spGet(url,token){
  const r = await fetch(url,{headers:{Authorization:`Bearer ${token}`}});
  if(r.status===401) throw new Error('token_expired');
  if(r.status===403) throw new Error('scope_missing');
  if(!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.json();
}

async function fetchRange(range, force=false){
  const keyMap={short:CACHE_SHORT,medium:CACHE_MEDIUM,long:CACHE_LONG};
  const ttlMap={short:TTL_SHORT,medium:TTL_MEDIUM,long:TTL_LONG};
  const key=keyMap[range], ttl=ttlMap[range];
  if(!force){ const c=cValid(key,ttl); if(c) return c; }
  const token = await spotifyUserToken();
  if(!token) return null;
  const [tracks,artists] = await Promise.all([
    spGet(`https://api.spotify.com/v1/me/top/tracks?time_range=${range}_term&limit=50`,token),
    spGet(`https://api.spotify.com/v1/me/top/artists?time_range=${range}_term&limit=50`,token),
  ]);
  const data={tracks:tracks.items||[],artists:artists.items||[]};
  cSave(key,data);
  return data;
}

function histLoad(){ try{ return JSON.parse(localStorage.getItem(HIST_KEY)||'[]'); }catch(e){ return []; } }
function histSave(arr){ try{ localStorage.setItem(HIST_KEY,JSON.stringify(arr)); }catch(e){} }
function histMerge(fresh, stored){
  const all=[...fresh,...stored];
  const seen=new Set();
  const out=[];
  for(const item of all){
    const k=`${item.track?.id}|${item.played_at}`;
    if(!item.track?.id||!item.played_at||seen.has(k)) continue;
    seen.add(k); out.push(item);
  }
  out.sort((a,b)=>new Date(b.played_at)-new Date(a.played_at));
  return out.slice(0,HIST_MAX);
}

async function fetchRecent(force=false){
  if(!force){ const c=cValid(CACHE_RECENT,TTL_RECENT); if(c) return c; }
  const token = await spotifyUserToken();
  if(!token) return null;
  let fresh=[], cursor=null;
  for(let i=0;i<3;i++){
    const url='https://api.spotify.com/v1/me/player/recently-played?limit=50'+(cursor?`&before=${cursor}`:'');
    const r=await spGet(url,token);
    const items=r.items||[];
    fresh=fresh.concat(items);
    cursor=r.cursors?.before;
    if(!cursor||items.length<50) break;
  }
  const merged=histMerge(fresh, histLoad());
  histSave(merged);
  cSave(CACHE_RECENT,merged);
  return merged;
}

function imageFromRanges(id){
  for(const k of ['short','medium','long']){
    const d=_d[k]; if(!d) continue;
    const found=(d.artists||[]).find(a=>a.id===id);
    if(found&&found.images&&found.images.length) return found.images;
  }
  return null;
}

async function enrichWeeklyArtists(artists, token){
  /* Step 1: reuse images already loaded from other ranges */
  const stillMissing=[];
  for(const a of artists){
    if(a.images&&a.images.length) continue;
    const imgs=imageFromRanges(a.id);
    if(imgs) a.images=imgs;
    else stillMissing.push(a);
  }
  /* Step 2: batch-fetch the rest from Spotify (same token used by load) */
  if(!stillMissing.length||!token) return;
  const ids=stillMissing.slice(0,50).map(a=>a.id).join(',');
  const r=await spGet(`https://api.spotify.com/v1/artists?ids=${ids}`,token);
  const map={}; (r.artists||[]).forEach(a=>{ if(a) map[a.id]=a; });
  stillMissing.forEach(a=>{ if(map[a.id]) a.images=map[a.id].images||[]; });
}

/* ---- helpers ---- */
function relTime(iso){
  const d=Date.now()-new Date(iso).getTime(), m=Math.floor(d/60000);
  if(m<1) return 'agora mesmo';
  if(m<60) return `há ${m} min`;
  const h=Math.floor(m/60);
  if(h<24) return `há ${h}h`;
  const days=Math.floor(h/24);
  if(days===1) return 'ontem';
  if(days<7) return `há ${days} dias`;
  return `há ${Math.floor(days/7)} sem.`;
}

function cover(images,size=56){
  if(!images||!images.length) return '';
  return (images.find(i=>i.width&&i.width>=size)||images[images.length-1]).url||'';
}

function timeSlot(iso){
  const h=new Date(iso).getHours();
  if(h>=6&&h<12) return 'manhã';
  if(h>=12&&h<18) return 'tarde';
  if(h>=18) return 'noite';
  return 'madrugada';
}

function genresOf(artists,topN=7){
  const cnt={};
  for(const a of artists) for(const g of (a.genres||[])){
    const root=(typeof genreToRoot==='function'&&genreToRoot(g))||g.split(/[\s-]/)[0];
    cnt[root]=(cnt[root]||0)+1;
  }
  return Object.entries(cnt).sort((a,b)=>b[1]-a[1]).slice(0,topN).map(([g,n])=>({g,n}));
}

/* ---- name cleanup (reutiliza os regex da Saúde quando disponíveis) ---- */
const cleanT = name => (window.cleanSpotifyTrackTitle && window.cleanSpotifyTrackTitle(name)) || name;

/* ---- build HTML pieces ---- */
function trackList(tracks,limit=10,showCnt=false){
  if(!tracks||!tracks.length) return '<p class="mt-empty">Nenhum dado disponível.</p>';
  return tracks.slice(0,limit).map((t,i)=>{
    const pos=i+1;
    const topCls=pos<=3?` mt-row-top${pos}`:'';
    const c=cover(t.album?.images,56);
    const img=c?`<img class="mt-cov" src="${c}" alt="" width="44" height="44" loading="lazy">`:`<div class="mt-cov mt-cov-empty"></div>`;
    const art=(t.artists||[]).map(a=>a.name).join(', ');
    const url=t.external_urls?.spotify||'#';
    const right=showCnt&&t._cnt?`<span class="mt-play-cnt">${t._cnt}×</span>`:'';
    return `<div class="mt-row${topCls}"><span class="mt-pos">${pos}</span>${img}<div class="mt-info"><a class="mt-nm" href="${url}" target="_blank" rel="noopener">${esc(cleanT(t.name))}</a><span class="mt-sub">${esc(art)}</span></div>${right}</div>`;
  }).join('');
}

function artistList(artists,limit=10,showCnt=false){
  if(!artists||!artists.length) return '<p class="mt-empty">Nenhum dado disponível.</p>';
  return artists.slice(0,limit).map((a,i)=>{
    const pos=i+1;
    const topCls=pos<=3?` mt-row-top${pos}`:'';
    const c=cover(a.images,56);
    const img=c?`<img class="mt-cov mt-cov-rd" src="${c}" alt="" width="44" height="44" loading="lazy">`:`<div class="mt-cov mt-cov-empty mt-cov-rd"></div>`;
    const gs=(a.genres||[]).slice(0,2).join(' · ');
    const url=a.external_urls?.spotify||'#';
    const right=showCnt&&a._cnt?`<span class="mt-play-cnt">${a._cnt}×</span>`:'';
    return `<div class="mt-row${topCls}"><span class="mt-pos">${pos}</span>${img}<div class="mt-info"><a class="mt-nm" href="${url}" target="_blank" rel="noopener">${esc(a.name)}</a>${gs?`<span class="mt-sub">${esc(gs)}</span>`:''}</div>${right}</div>`;
  }).join('');
}

function genreChips(artists){
  const gs=genresOf(artists); if(!gs.length) return '';
  const max=gs[0].n;
  return `<div class="mt-genres">${gs.map(({g,n})=>`<span class="mt-genre-chip" style="opacity:${(0.4+0.6*(n/max)).toFixed(2)}">${esc(g)}</span>`).join('')}</div>`;
}

function tabContent(data,range='short'){
  if(!data) return '<p class="mt-empty">Dados indisponíveis. Tente atualizar.</p>';
  const gc=genreChips(data.artists);
  const periodLbl={short:'mês',medium:'6 meses',long:'todo o tempo'}[range]||'período';
  return `
    <div class="mt-period-hdr">
      <h2 class="mt-period-title">Mais ouvidos do <span class="mt-period-accent">${periodLbl}</span></h2>
      <p class="mt-period-note">O Spotify não disponibiliza contagem de plays pela API — só o ranking.</p>
    </div>
    <div class="mt-two-col">
      <div class="mt-col"><div class="mt-col-title">Músicas</div><div class="mt-list">${trackList(data.tracks,10,false)}</div></div>
      <div class="mt-col"><div class="mt-col-title">Artistas</div><div class="mt-list">${artistList(data.artists,10,false)}</div></div>
    </div>
    ${gc?`<div class="mt-sec-hdr" style="margin-top:16px"><span class="mt-sec-title">Gêneros do momento</span></div>${gc}`:''}`;
}

function buildFase(shortArt,longArt,shortTrk,longTrk){
  if(!shortArt||!longArt) return '';
  const sArtSet=new Set(shortArt.slice(0,25).map(a=>a.name));
  const lArtSet=new Set(longArt.slice(0,25).map(a=>a.name));
  const news=shortArt.filter(a=>!lArtSet.has(a.name)).slice(0,5);
  const cons=shortArt.filter(a=>lArtSet.has(a.name)).slice(0,5);
  const gone=longArt.filter(a=>!sArtSet.has(a.name)).slice(0,4);
  const rows=[];
  const chips=arr=>arr.map(({name,url})=>
    url?`<a class="mt-fase-chip" href="${esc(url)}" target="_blank" rel="noopener">${esc(name)}</a>`
       :`<span class="mt-fase-chip">${esc(name)}</span>`
  ).join('');
  const artRows=[];
  if(news.length) artRows.push(`<div class="mt-fase-row"><span class="mt-badge mt-badge-new">✦ Entraram no top</span><div class="mt-fase-nms">${chips(news.map(a=>({name:a.name,url:a.external_urls?.spotify})))}</div></div>`);
  if(cons.length) artRows.push(`<div class="mt-fase-row"><span class="mt-badge mt-badge-on">⟳ Sempre no top</span><div class="mt-fase-nms">${chips(cons.map(a=>({name:a.name,url:a.external_urls?.spotify})))}</div></div>`);
  if(gone.length) artRows.push(`<div class="mt-fase-row"><span class="mt-badge mt-badge-off">↓ Saíram do top</span><div class="mt-fase-nms">${chips(gone.map(a=>({name:a.name,url:a.external_urls?.spotify})))}</div></div>`);

  const trkRows=[];
  if(shortTrk&&longTrk){
    const lTrkSet=new Set(longTrk.slice(0,50).map(t=>t.id));
    const sTrkSet=new Set(shortTrk.slice(0,50).map(t=>t.id));
    const newTrks=shortTrk.filter(t=>!lTrkSet.has(t.id)).slice(0,5);
    const consTrks=shortTrk.filter(t=>lTrkSet.has(t.id)).slice(0,5);
    const goneTrks=longTrk.filter(t=>!sTrkSet.has(t.id)).slice(0,4);
    if(newTrks.length) trkRows.push(`<div class="mt-fase-row"><span class="mt-badge mt-badge-trk-new">♪ Entraram no top</span><div class="mt-fase-nms">${chips(newTrks.map(t=>({name:cleanT(t.name),url:t.album?.external_urls?.spotify})))}</div></div>`);
    if(consTrks.length) trkRows.push(`<div class="mt-fase-row"><span class="mt-badge mt-badge-trk-on">♪ Sempre no top</span><div class="mt-fase-nms">${chips(consTrks.map(t=>({name:cleanT(t.name),url:t.album?.external_urls?.spotify})))}</div></div>`);
    if(goneTrks.length) trkRows.push(`<div class="mt-fase-row"><span class="mt-badge mt-badge-trk-off">♪ Saíram do top</span><div class="mt-fase-nms">${chips(goneTrks.map(t=>({name:cleanT(t.name),url:t.album?.external_urls?.spotify})))}</div></div>`);
  }

  if(!artRows.length&&!trkRows.length) return '';
  const max=Math.max(artRows.length,trkRows.length);
  let cells=`<div class="mt-col-title">Bandas</div><div class="mt-col-title">Músicas</div>`;
  for(let i=0;i<max;i++){
    cells+=(artRows[i]||'<div class="mt-fase-empty"></div>');
    cells+=(trkRows[i]||'<div class="mt-fase-empty"></div>');
  }
  return `<div class="mt-fase-grid">${cells}</div>`;
}

function buildTimeChart(recent){
  if(!recent||!recent.length) return '';
  const cnt={manhã:0,tarde:0,noite:0,madrugada:0};
  for(const item of recent) cnt[timeSlot(item.played_at)]++;
  const total=recent.length;
  const order=['manhã','tarde','noite','madrugada'];
  const icons={manhã:'☼',tarde:'⊙',noite:'☾',madrugada:'★'};
  const hues={manhã:'38',tarde:'48',noite:'220',madrugada:'265'};
  const peak=order.reduce((a,b)=>cnt[a]>=cnt[b]?a:b);
  const tiles=order.map(k=>{
    const pct=Math.round((cnt[k]/total)*100);
    const isPeak=k===peak;
    return `<div class="mt-time-tile${isPeak?' mt-time-peak':''}" style="--th:${hues[k]};--tp:${pct}">
      <div class="mt-time-fill"></div>
      <div class="mt-time-tile-body">
        <span class="mt-time-icon">${icons[k]}</span>
        <span class="mt-time-pct-big">${pct}%</span>
        <span class="mt-time-slot">${k}</span>
      </div>
    </div>`;
  }).join('');
  return `<div class="mt-time-chart"><div class="mt-time-tiles">${tiles}</div><p class="mt-time-note">Você escuta mais de <strong>${peak}</strong> — ${Math.round((cnt[peak]/total)*100)}% das ${total} reproduções recentes.</p></div>`;
}

function buildViciante(recent){
  if(!recent||!recent.length) return null;
  const cnt={}, tracks={};
  for(const item of recent){
    const id=item.track?.id; if(!id) continue;
    cnt[id]=(cnt[id]||0)+1; tracks[id]=item.track;
  }
  const top=Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0];
  if(!top||top[1]<3) return null;
  const t=tracks[top[0]]; if(!t) return null;
  const c=cover(t.album?.images,64);
  const art=(t.artists||[]).map(a=>a.name).join(', ');
  return `<div class="mt-viciante">
    ${c?`<img class="mt-cov mt-cov-lg" src="${c}" alt="" width="56" height="56" loading="lazy">`:`<div class="mt-cov mt-cov-lg mt-cov-empty"></div>`}
    <div class="mt-info"><span class="mt-nm">${esc(cleanT(t.name))}</span><span class="mt-sub">${esc(art)}</span><span class="mt-vic-cnt">${top[1]}× nas últimas ${recent.length} reproduções</span></div>
  </div>`;
}

function buildCruzamento(shortTracks){
  if(!shortTracks||!shortTracks.length) return '';
  if(typeof T==='undefined'||!T.length) return '';
  const savedIds=new Set(T.map(t=>t.m&&t.m.id).filter(Boolean));
  const savedKey=new Set(T.map(t=>`${(t.title||'').toLowerCase()}|${(t.artist||'').toLowerCase()}`));
  const inPl=shortTracks.filter(t=>savedIds.has(t.id)||savedKey.has(`${t.name.toLowerCase()}|${(t.artists?.[0]?.name||'').toLowerCase()}`)).slice(0,6);
  const notPl=shortTracks.filter(t=>!savedIds.has(t.id)&&!savedKey.has(`${t.name.toLowerCase()}|${(t.artists?.[0]?.name||'').toLowerCase()}`)).slice(0,5);
  const trkChip=t=>{const url=t.album?.external_urls?.spotify||(t.album?.id?`https://open.spotify.com/album/${t.album.id}`:(t.external_urls?.spotify||''));return url?`<a class="mt-fase-chip" href="${esc(url)}" target="_blank" rel="noopener">${esc(cleanT(t.name))}</a>`:`<span class="mt-fase-chip">${esc(cleanT(t.name))}</span>`;};
  const rows=[];
  if(inPl.length) rows.push(`<div class="mt-fase-row"><span class="mt-badge mt-badge-on">Já na playlist</span><span class="mt-fase-nms">${inPl.map(trkChip).join('')}</span></div>`);
  if(notPl.length) rows.push(`<div class="mt-fase-row"><span class="mt-badge mt-badge-new">Ainda não salvou</span><span class="mt-fase-nms">${notPl.map(trkChip).join('')}</span></div>`);
  return rows.length?`<div class="mt-fase">${rows.join('')}</div>`:'';
}

function buildNaoSalvos(shortArt){
  if(!shortArt||!shortArt.length) return '';
  if(typeof T==='undefined'||!T.length) return '';
  const saved=new Set((typeof ALL_BANDS!=='undefined'?ALL_BANDS:[...new Set(T.flatMap(t=>t.bands||[]))]).map(b=>b.toLowerCase()));
  const out=shortArt.filter(a=>!saved.has(a.name.toLowerCase())).slice(0,8);
  if(!out.length) return '';
  const artChip=a=>{const url=a.external_urls?.spotify||(a.id?`https://open.spotify.com/artist/${a.id}`:'');return url?`<a class="mt-fase-chip" href="${esc(url)}" target="_blank" rel="noopener">${esc(a.name)}</a>`:`<span class="mt-fase-chip">${esc(a.name)}</span>`;};
  return `<div class="mt-fase"><div class="mt-fase-row"><span class="mt-badge mt-badge-off">Fora da playlist</span><span class="mt-fase-nms">${out.map(artChip).join('')}</span></div></div>`;
}

function buildDescoberta(shortTracks, mediumTracks){
  if(!shortTracks||!shortTracks.length) return '';
  const medIds=new Set((mediumTracks||[]).map(t=>t.id).filter(Boolean));
  const medKeys=new Set((mediumTracks||[]).map(t=>`${t.name.toLowerCase()}|${(t.artists?.[0]?.name||'').toLowerCase()}`));
  const novas=shortTracks.filter(t=>{
    if(medIds.has(t.id)) return false;
    if(medKeys.has(`${t.name.toLowerCase()}|${(t.artists?.[0]?.name||'').toLowerCase()}`)) return false;
    return true;
  }).slice(0,8);
  if(!novas.length) return '';
  const chip=t=>{const url=t.album?.external_urls?.spotify||(t.album?.id?`https://open.spotify.com/album/${t.album.id}`:(t.external_urls?.spotify||''));return url?`<a class="mt-fase-chip" href="${esc(url)}" target="_blank" rel="noopener">${esc(cleanT(t.name))}</a>`:`<span class="mt-fase-chip">${esc(cleanT(t.name))}</span>`;};
  return `<div class="mt-fase"><div class="mt-fase-row"><span class="mt-badge mt-badge-trk-new">♪ Novas este mês</span><span class="mt-fase-nms">${novas.map(chip).join('')}</span></div></div>`;
}

function buildNums(short,medium,longd,recent){
  const cards=[];
  if(recent&&recent.length){
    const uT=new Set(recent.map(i=>i.track?.id).filter(Boolean));
    const uA=new Set(recent.flatMap(i=>(i.track?.artists||[]).map(a=>a.id)).filter(Boolean));
    const dur=recent.reduce((s,i)=>s+(i.track?.duration_ms||0),0);
    const hrs=(dur/3600000).toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1});
    cards.push({v:uT.size,l:'Faixas únicas recentes'},{v:uA.size,l:'Artistas únicos recentes'});
    if(parseFloat(hrs.replace(',','.'))>0) cards.push({v:`~${hrs}h`,l:'Horas estimadas (recente)'});
  }
  if(short) cards.push({v:short.tracks.length,l:'No top do mês'},{v:short.artists.length,l:'Artistas no top do mês'});
  if(longd) cards.push({v:longd.tracks.length,l:'No top de sempre'},{v:longd.artists.length,l:'Artistas no top de sempre'});
  if(!cards.length) return '';
  return `<div class="mt-num-grid">${cards.map(c=>`<div class="mt-num-card"><div class="mt-num-val">${c.v}</div><div class="mt-num-lbl">${c.l}</div></div>`).join('')}</div>`;
}

/* ---- full render ---- */
function render(){
  if(!_pg) return;
  const body=_pg.querySelector('#mt-body');
  if(!body) return;

  const short=_d.short, medium=_d.medium, longd=_d.long, recent=_d.recent;

  /* tab content — live or snapshot */
  const snapList=snapGetList(_tab);
  const snapI=_snapIdx[_tab];
  const isSnap=snapI!==null&&snapList[snapI];
  const tabData=isSnap?snapList[snapI]:_d[_tab];
  const snapBanner=isSnap?`<div class="mt-snap-hist">📅 Visualizando histórico — ${snapFmtKey(_tab,snapList[snapI].key)}</div>`:'';
  const tcHtml=snapBanner+tabContent(tabData, _tab);

  /* insights only when live */
  const fase    = isSnap?null:buildFase(short?.artists, longd?.artists, short?.tracks, longd?.tracks);
  const timeC   = isSnap?null:buildTimeChart(recent);
  const vic     = isSnap?null:buildViciante(recent);
  const cruz    = isSnap?null:buildCruzamento(short?.tracks);
  const naoSalv = isSnap?null:buildNaoSalvos(short?.artists);
  const descob  = isSnap?null:buildDescoberta(short?.tracks, medium?.tracks);
  const nums    = isSnap?null:buildNums(short, medium, longd, recent);

  const tabs=['short','medium','long'];
  const tabLbl={short:'Mês',medium:'6 Meses',long:'Todo o Tempo'};
  const tabBtns=tabs.map(r=>`<button class="mt-tab-btn${_tab===r?' mt-tab-on':''}" data-range="${r}" type="button" role="tab" aria-selected="${_tab===r}">${tabLbl[r]}</button>`).join('');
  const snapNav=buildSnapNav(_tab);

  let html=`
    <div id="mt-tabs-wrap">
      <div class="mt-tabs" role="tablist" aria-label="Período">${tabBtns}</div>
      ${snapNav}
    </div>
    <div id="mt-tab-content">${tcHtml}</div>`;

  /* ---- insights grid ---- */
  /* Escutado recentemente — full width */
  if(recent&&recent.length){
    const cleanName = window.cleanSpotifyTrackTitle || (s=>s);
    const items=recent.slice(0,36).map(item=>{
      const t=item.track; if(!t) return '';
      const c=cover(t.album?.images,48);
      const img=c?`<img class="mt-cov mt-cov-sm" src="${c}" alt="" width="36" height="36" loading="lazy">`:`<div class="mt-cov mt-cov-sm mt-cov-empty"></div>`;
      const art=(t.artists||[]).map(a=>a.name).join(', ');
      return `<div class="mt-rec-item">${img}<div class="mt-info"><span class="mt-nm-sm">${esc(cleanName(t.name))}</span><span class="mt-sub">${esc(art)} · <span class="mt-rec-time">${relTime(item.played_at)}</span></span></div></div>`;
    }).filter(Boolean).join('');
    html+=`<div class="mt-section mt-span-2"><div class="mt-sec-hdr"><span class="mt-sec-title">Escutado recentemente</span><button class="gbtn" type="button" id="mt-rec-all" style="font-size:var(--fs-sm)">Ver todas</button><span class="mt-sec-sub">Últimas ${recent.length} reproduções</span></div><div class="mt-rec-list">${items}</div></div>`;
  }

  /* open 2-col grid for remaining insights */
  html+=`<div class="mt-insights-grid">`;

  /* linha 1: fase (3/6) + horário (3/6) → cada um tem 1.5× a largura dos de baixo */
  if(fase)   html+=`<div class="mt-section mt-span-3"><div class="mt-sec-hdr"><span class="mt-sec-title">Sua fase atual</span><span class="mt-sec-sub">Comparando o mês com o histórico</span></div>${fase}</div>`;
  if(timeC)  html+=`<div class="mt-section mt-span-3"><div class="mt-sec-hdr"><span class="mt-sec-title">Horário de escuta</span><span class="mt-sec-sub">Baseado nas últimas reproduções</span></div>${timeC}</div>`;
  /* linha 2: 3 cards (2/6 cada = 1 col no conceito de 3) */
  if(cruz)   html+=`<div class="mt-section mt-span-2"><div class="mt-sec-hdr"><span class="mt-sec-title">Seu top vs sua playlist</span><span class="mt-sec-sub">Músicas do top do mês</span></div>${cruz}</div>`;
  if(naoSalv)html+=`<div class="mt-section mt-span-2"><div class="mt-sec-hdr"><span class="mt-sec-title">Você ouviu mas não salvou</span><span class="mt-sec-sub">Artistas no seu top que não estão na playlist</span></div>${naoSalv}</div>`;
  if(descob) html+=`<div class="mt-section mt-span-2"><div class="mt-sec-hdr"><span class="mt-sec-title">Descoberta recente</span><span class="mt-sec-sub">No top do mês mas não no top de 6 meses</span></div>${descob}</div>`;
  /* linha 3: faixa viciante (quando houver) */
  if(vic)    html+=`<div class="mt-section mt-span-2"><div class="mt-sec-hdr"><span class="mt-sec-title">Faixa viciante</span><span class="mt-sec-sub">Mais repetida nos últimos plays</span></div>${vic}</div>`;
  if(nums)   html+=`<div class="mt-section ${vic?'mt-span-4':'mt-span-6'}"><div class="mt-sec-hdr"><span class="mt-sec-title">Em números</span></div>${nums}</div>`;

  html+=`</div><div style="height:48px"></div>`;
  body.innerHTML=html;

  /* Ver todas as reproduções recentes */
  body.querySelector('#mt-rec-all')?.addEventListener('click',()=>{
    const all=_d.recent||[];
    const cleanName2 = window.cleanSpotifyTrackTitle || (s=>s);
    const rows=all.map((item,i)=>{
      const t=item.track; if(!t) return '';
      const c=cover(t.album?.images,48);
      const img=c?`<img class="mt-cov mt-cov-sm" src="${c}" alt="" width="36" height="36" loading="lazy">`:`<div class="mt-cov mt-cov-sm mt-cov-empty"></div>`;
      const art=(t.artists||[]).map(a=>a.name).join(', ');
      return `<div class="mt-rec-item"><span class="muted" style="font-size:var(--fs-xs);min-width:22px;text-align:right">${i+1}</span>${img}<div class="mt-info"><span class="mt-nm-sm">${esc(cleanName2(t.name))}</span><span class="mt-sub">${esc(art)} · <span class="mt-rec-time">${relTime(item.played_at)}</span></span></div></div>`;
    }).filter(Boolean).join('');
    const bd=document.createElement('div');
    bd.style.marginTop='-10px';
    bd.innerHTML=`<div class="mt-rec-list tbscroll" style="max-height:70vh;overflow-y:auto;padding-right:4px;grid-template-columns:repeat(3,1fr)">${rows}</div>`;
    openModal({title:'Escutado recentemente', headerExtra:`<span style="color:var(--ink-3);font-size:var(--fs-sm)">${all.length} reproduções</span>`, body:bd, size:'md'});
  });

  /* wire snapshot navigation */
  body.querySelectorAll('.mt-snap-btn').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const dir=btn.dataset.snap;
      const snaps=snapGetList(_tab);
      const cur=_snapIdx[_tab];
      if(dir==='older'){
        _snapIdx[_tab]=cur===null?snaps.length-1:Math.max(0,cur-1);
      } else {
        if(cur!==null) _snapIdx[_tab]=cur>=snaps.length-1?null:cur+1;
      }
      render();
    });
  });

  /* wire tab buttons */
  body.querySelectorAll('.mt-tab-btn').forEach(btn=>{
    btn.addEventListener('click',async()=>{
      const range=btn.dataset.range;
      if(range===_tab) return;
      _tab=range;
      if(_d[range]){
        render();
      } else {
        const tc=body.querySelector('#mt-tab-content');
        if(tc) tc.innerHTML='<div class="mt-loading-sm"><div class="mt-spinner"></div></div>';
        body.querySelectorAll('.mt-tab-btn').forEach(b=>{ b.classList.toggle('mt-tab-on',b.dataset.range===_tab); b.setAttribute('aria-selected',String(b.dataset.range===_tab)); });
        try{
          _d[range]=await fetchRange(range);
          render();
        }catch(e){
          if(e.message==='scope_missing'){ renderScopeError(); return; }
          if(tc) tc.innerHTML=`<p class="mt-empty">Erro: ${esc(e.message)}</p>`;
        }
      }
    });
  });
}

function renderNoAuth(){
  if(!_pg) return;
  const body=_pg.querySelector('#mt-body'); if(!body) return;
  body.innerHTML=`<div class="mt-no-auth">
    <svg viewBox="0 0 24 24" width="52" height="52" fill="currentColor" aria-hidden="true"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>
    <p>Conecte-se ao Spotify para ver seu histórico de escuta.</p>
    <button class="dbtn" id="mt-connect-btn" type="button">Conectar ao Spotify</button>
  </div>`;
  body.querySelector('#mt-connect-btn')?.addEventListener('click',()=>{
    closeMeuTop();
    setTimeout(()=>document.getElementById('sp-login-btn')?.click(),320);
  });
}

function renderScopeError(){
  if(!_pg) return;
  const body=_pg.querySelector('#mt-body'); if(!body) return;
  body.innerHTML=`<div class="mt-no-auth">
    <svg viewBox="0 0 24 24" width="52" height="52" fill="currentColor" aria-hidden="true"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>
    <p>O seu login do Spotify precisa de permissão adicional para ler o historico de escuta. Reconecte para liberar.</p>
    <button class="dbtn" id="mt-reconnect-btn" type="button">Reconectar ao Spotify</button>
  </div>`;
  body.querySelector('#mt-reconnect-btn')?.addEventListener('click',()=>{
    closeMeuTop();
    setTimeout(()=>document.getElementById('sp-login-btn')?.click(),320);
  });
}
function renderLoading(){
  if(!_pg) return;
  const body=_pg.querySelector('#mt-body'); if(!body) return;
  body.innerHTML=`<div class="mt-loading"><div class="mt-spinner"></div><p>Carregando dados do Spotify…</p></div>`;
}

function renderError(msg){
  if(!_pg) return;
  const body=_pg.querySelector('#mt-body'); if(!body) return;
  body.innerHTML=`<div class="mt-no-auth"><p>Erro: ${esc(msg)}</p><button class="dbtn" id="mt-retry" type="button">Tentar novamente</button></div>`;
  body.querySelector('#mt-retry')?.addEventListener('click',()=>load(true));
}

/* ---- load data ---- */
async function load(force=false){
  if(_loading) return;
  _loading=true;
  _lastLoad=Date.now();
  renderLoading();

  try{
    const token=await spotifyUserToken();
    if(!token){ _loading=false; renderNoAuth(); return; }

    /* load current tab + recent first */
    const [curData,recent]=await Promise.all([fetchRange(_tab,force), fetchRecent(force)]);
    _d[_tab]=curData;
    _d.recent=recent;

    /* save snapshot */
    if(curData) snapSave(_tab, curData);

    _loading=false;
    render();

    /* load other tabs in background; re-render as each arrives so insights update */
    const others=['short','medium','long'].filter(r=>r!==_tab);
    others.forEach(r=>fetchRange(r,force).then(d=>{
      _d[r]=d;
      snapSave(r, d);
      if(_snapIdx[_tab]===null) render();
    }).catch(()=>{}));

  }catch(e){
    _loading=false;
    if(e.message==='token_expired'||e.message==='scope_missing'){ renderScopeError(); return; }
    renderError(e.message||'falha desconhecida');
  }
}

/* ---- create page element ---- */
function ensurePage(){
  if(_pg) return _pg;
  _pg=document.createElement('div');
  _pg.id='mt-pg';
  _pg.setAttribute('role','region');
  _pg.setAttribute('aria-label','Meu Top');
  _pg.hidden=true;

  const trophyIcon=`<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94.63 1.5 1.98 2.63 3.61 2.96V19H7v2h10v-2h-4v-3.1c1.63-.33 2.98-1.46 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2zM5 8V7h2v3.82C5.84 10.4 5 9.3 5 8zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1z"/></svg>`;
  const refreshIcon=`<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/></svg>`;
  const backIcon=`<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>`;

  _pg.innerHTML=`
    <div id="mt-hdr">
      <button id="mt-back" class="dbtn" type="button" aria-label="Voltar ao painel">${backIcon}<span>Voltar ao painel</span></button>
      <div id="mt-title">${trophyIcon}<span>Meu Top</span></div>
      <button id="mt-refresh" class="dbtn" type="button" title="Atualizar dados do Spotify">${refreshIcon}<span>Atualizar</span></button>
    </div>
    <div id="mt-body"></div>`;

  document.body.appendChild(_pg);

  _pg.querySelector('#mt-back').addEventListener('click',()=>closeMeuTop());
  _pg.querySelector('#mt-refresh').addEventListener('click',()=>{
    [CACHE_SHORT,CACHE_MEDIUM,CACHE_LONG,CACHE_RECENT].forEach(cClear);
    _d={};
    toast('Atualizando dados do Spotify…');
    load(true);
  });

  return _pg;
}

/* ---- live refresh ---- */
async function liveRefreshTick(){
  if(!_isOpen||_loading) return;
  try{
    const token=await spotifyUserToken(); if(!token) return;
    /* lightweight check: 204 = nothing playing, skip */
    const chk=await fetch('https://api.spotify.com/v1/me/player',{headers:{Authorization:`Bearer ${token}`}});
    if(chk.status===204||!chk.ok) return;
    const state=await chk.json();
    if(!state.is_playing) return;
    /* user is listening — refresh recently-played and re-render */
    const fresh=await fetchRecent(true);
    if(!fresh) return;
    _d.recent=fresh;
    if(_snapIdx[_tab]===null) render();
  }catch(e){}
}

function startLiveRefresh(){
  if(_liveTimer) return;
  _liveTimer=setInterval(liveRefreshTick,LIVE_INTERVAL);
}

function stopLiveRefresh(){
  if(_liveTimer){ clearInterval(_liveTimer); _liveTimer=null; }
}

/* ---- open / close ---- */
function openMeuTop(){
  ensurePage();
  if(_isOpen) return;
  _isOpen=true;
  _mtOpenScrollY = window.scrollY;
  document.body.classList.add('mt-pg-open');
  history.pushState({meutopOpen:true},'','#meu-top');
  _pg.hidden=false;
  requestAnimationFrame(()=>_pg.classList.add('mt-pg-on'));
  const forceRefresh = Date.now() - _lastLoad > REOPEN_COOLDOWN;
  load(forceRefresh);
  startLiveRefresh();
}

function closeMeuTop(goBack=true){
  if(!_pg||!_isOpen) return;
  _isOpen=false;
  stopLiveRefresh();
  document.body.classList.remove('mt-pg-open');
  _pg.classList.remove('mt-pg-on');
  setTimeout(()=>{ if(!_isOpen) _pg.hidden=true; },280);
  if(typeof window.setTabScroll==='function') window.setTabScroll(_mtOpenScrollY);
  if(goBack&&location.hash==='#meu-top') history.back();
}

window.openMeuTop=openMeuTop;
window.closeMeuTop=closeMeuTop;

/* ---- keyboard / history ---- */
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&_isOpen){ e.stopPropagation(); closeMeuTop(); }
},true);
window.addEventListener('popstate',()=>{
  if(!_isOpen) return;
  if(location.hash!=='#meu-top') closeMeuTop(false);
});

/* ---- clean hash on refresh ---- */
if(location.hash==='#meu-top') history.replaceState(null,'',location.pathname+location.search);

/* ---- toolbar button ---- */
(function(){
  const btn=document.getElementById('dt-meutop'); if(!btn) return;
  const icon=`<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="6.2" stroke="currentColor" stroke-width="1.4"/><path d="M8 4.5V8l2.5 2" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  btn.innerHTML=icon+'<span>Histórico</span>';
  btn.addEventListener('click',openMeuTop);
})();

})();
