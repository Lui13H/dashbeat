/* tiers.js — Task 57: TierMaker da playlist */
(function(){
'use strict';

const KEY_PFX = 'catalogo-musical:tiers-';
const MODES   = ['musicas','albuns','bandas'];
const MODE_LBL = {musicas:'Músicas', albuns:'Álbuns', bandas:'Bandas'};
const TIER_DFLT = [
  {id:'S', label:'S', color:'#e17055'},
  {id:'A', label:'A', color:'#fdcb6e'},
  {id:'B', label:'B', color:'#55efc4'},
  {id:'C', label:'C', color:'#74b9ff'},
  {id:'D', label:'D', color:'#a29bfe'},
];

/* ---- state ---- */
let _md    = null; // current modal api
let _mode  = 'musicas';
let _data  = {};   // mode -> [{id,label,color,items:[key]}]
let _items = [];   // flat list for current mode

/* ---- persistence ---- */
function _load(mode){
  try{
    const s = JSON.parse(localStorage.getItem(KEY_PFX+mode)||'null');
    if(Array.isArray(s)&&s.length) return s;
  }catch(e){}
  return TIER_DFLT.map(t=>({...t, items:[]}));
}
function _save(mode){
  try{ localStorage.setItem(KEY_PFX+mode, JSON.stringify(_data[mode])); }catch(e){}
}
function _ensure(mode){
  if(!_data[mode]) _data[mode] = _load(mode);
}

/* ---- label sizing (canvas-based) ---- */
function _textColor(bg){
  let r=0,g=0,b=0;
  if(bg&&bg[0]==='#'){const h=bg.slice(1);r=parseInt(h.slice(0,2),16);g=parseInt(h.slice(2,4),16);b=parseInt(h.slice(4,6),16);}
  else if(bg){const m=bg.match(/\d+/g)||[];r=+m[0]||0;g=+m[1]||0;b=+m[2]||0;}
  const lin=c=>{c/=255;return c<=.03928?c/12.92:Math.pow((c+.055)/1.055,2.4);};
  const L=.2126*lin(r)+.7152*lin(g)+.0722*lin(b);
  return (L+.05)/.05 >= 1.05/(L+.05) ? '#000':'#fff';
}
function _labelDims(label){
  if(!label) return {fontSize:22, width:72};
  if(!_labelDims._cvs) _labelDims._cvs = document.createElement('canvas');
  const ctx = _labelDims._cvs.getContext('2d');
  const PAD = 18; // padding total (9px each side)
  const MAX = 130;
  const words = label.split(/\s+/).filter(Boolean);
  for(const fs of [22,18,13,10]){
    ctx.font = '800 '+fs+'px sans-serif';
    const maxWordW = Math.max(...words.map(w=>ctx.measureText(w).width), 0);
    if(maxWordW + PAD <= MAX || fs === 10)
      return {fontSize:fs, width:Math.max(72, Math.ceil(maxWordW)+PAD)};
  }
  return {fontSize:10, width:MAX};
}

/* ---- item builders ---- */
function _trackKey(t){ return (t.m&&t.m.id) ? t.m.id : (t.title+'|||'+t.artist); }
function _trackCover(t){ return (t.m&&t.m.p)||coverOf(t.artist+'|'+t.album)||null; }

function _buildItems(mode){
  if(mode==='musicas'){
    return T.map(t=>({
      key:  _trackKey(t),
      name: t.title,
      sub:  t.artist===NI?'':t.artist,
      cover:_trackCover(t),
    }));
  }
  if(mode==='albuns'){
    const seen=new Set(), out=[];
    for(const t of T){
      const key=t.artist+'|'+t.album;
      if(seen.has(key)) continue; seen.add(key);
      out.push({
        key,
        name: t.album===NI?'Sem álbum':t.album,
        sub:  t.artist===NI?'':t.artist,
        cover: coverOf(t.artist+'|'+t.album)||(t.m&&t.m.p)||null,
      });
    }
    return out;
  }
  if(mode==='bandas'){
    const bmap=new Map();
    for(const t of T){
      for(const b of t.bands){
        if(b===NI) continue;
        const info=bmap.get(b)||{count:0,cover:null};
        info.count++;
        if(!info.cover){ const c=coverOf(t.artist+'|'+t.album)||(t.m&&t.m.p); if(c) info.cover=c; }
        bmap.set(b,info);
      }
    }
    return [...bmap.entries()].map(([name,info])=>({
      key:name, name, sub:info.count+' faixa'+(info.count!==1?'s':''), cover:info.cover,
    }));
  }
  return [];
}

/* ---- helpers ---- */
function _findItem(key){ return _items.find(i=>i.key===key); }
function _poolItems(){
  _ensure(_mode);
  const inTier=new Set(_data[_mode].flatMap(t=>t.items));
  return _items.filter(i=>!inTier.has(i.key));
}
function _validKeys(){ return new Set(_items.map(i=>i.key)); }
function _pruneKeys(){
  _ensure(_mode);
  const vk=_validKeys();
  for(const tier of _data[_mode]) tier.items=tier.items.filter(k=>vk.has(k));
}

/* ---- item HTML ---- */
function _itemEl(item){
  const div=document.createElement('div');
  div.className='ti-item';
  div.draggable=false;
  div.dataset.key=item.key;
  div.title=item.name+(item.sub?' — '+item.sub:'');
  const covDiv=document.createElement('div');
  covDiv.className='ti-cov';
  if(item.cover) covDiv.style.backgroundImage='url(\''+item.cover.replace(/'/g,"\\'")+"')";
  else { const sp=document.createElement('span'); sp.className='ti-init'; sp.textContent=(item.name[0]||'?').toUpperCase(); covDiv.appendChild(sp); }
  const nm=document.createElement('div');
  nm.className='ti-nm'; nm.textContent=item.name;
  div.appendChild(covDiv); div.appendChild(nm);
  return div;
}

/* ---- render ---- */
function _render(){
  if(!_md) return;
  _ensure(_mode);
  _pruneKeys();

  const board=_md.q('.ti-board');
  board.innerHTML='';

  const _maxLw=Math.max(..._data[_mode].map(t=>_labelDims(t.label).width));

  for(const tier of _data[_mode]){
    const row=document.createElement('div');
    row.className='ti-row'; row.dataset.tierId=tier.id;

    const lbl=document.createElement('div');
    lbl.className='ti-label'; lbl.draggable=true;
    lbl.style.background=tier.color;
    const {fontSize:_lfs}=_labelDims(tier.label);
    lbl.style.width=_maxLw+'px'; lbl.style.minWidth=_maxLw+'px';
    lbl.innerHTML='<span class="ti-label-txt" style="font-size:'+_lfs+'px;color:'+_textColor(tier.color)+'">'+esc(tier.label)+'</span>';

    const items=document.createElement('div');
    items.className='ti-items'; items.dataset.dropTier=tier.id;

    for(const key of tier.items){
      const item=_findItem(key); if(!item) continue;
      items.appendChild(_itemEl(item));
    }

    const cfgBtn=document.createElement('button');
    cfgBtn.className='ti-cfg-btn'; cfgBtn.type='button'; cfgBtn.title='Configurar tier';
    cfgBtn.dataset.tid=tier.id;
    cfgBtn.innerHTML='<svg width="4" height="16" viewBox="0 0 4 16" fill="currentColor" aria-hidden="true"><circle cx="2" cy="2.5" r="1.5"/><circle cx="2" cy="8" r="1.5"/><circle cx="2" cy="13.5" r="1.5"/></svg>';

    const cfgPanel=document.createElement('div');
    cfgPanel.className='ti-cfg-panel'; cfgPanel.hidden=true;
    cfgPanel.innerHTML=
      '<label class="ti-cfg-row"><span>Nome</span><input class="ti-label-inp" type="text" maxlength="20" value="'+esc(tier.label)+'"></label>'+
      '<label class="ti-cfg-row"><span>Cor</span><input type="color" class="ti-color-pick" value="'+tier.color+'" data-tid="'+tier.id+'"></label>'+
      '<div class="ti-cfg-row ti-cfg-move"><span>Mover</span>'+
        '<button class="ti-move-btn" type="button" data-tid="'+tier.id+'" data-dir="-1" title="Mover para cima">↑</button>'+
        '<button class="ti-move-btn" type="button" data-tid="'+tier.id+'" data-dir="1" title="Mover para baixo">↓</button>'+
      '</div>'+
      '<button class="ti-del-tier" type="button" data-tid="'+tier.id+'">× Remover tier</button>';

    row.appendChild(lbl); row.appendChild(items); row.appendChild(cfgBtn); row.appendChild(cfgPanel);
    board.appendChild(row);
  }

  /* add-tier button */
  const addRow=document.createElement('div');
  addRow.className='ti-add-row'; addRow.setAttribute('role','button'); addRow.tabIndex=0;
  addRow.innerHTML='<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 2v12M2 8h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg> Novo tier';
  addRow.addEventListener('click', e=>{ if(_drag.key||_drag.rowId) return; _addTier(); });
  addRow.addEventListener('keydown', e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); _addTier(); } });
  board.appendChild(addRow);

  /* pool */
  const pool=_md.q('.ti-pool-items');
  pool.innerHTML='';
  for(const item of _poolItems()) pool.appendChild(_itemEl(item));

  const ph=_md.q('.ti-pool-ph');
  if(ph) ph.style.display=_poolItems().length?'none':'';
}

/* ---- drag & drop (HTML5 + touch) ---- */
let _drag={key:null, fromTier:null, ghost:null, rowId:null};

function _startDrag(key, fromTier){
  _drag.key=key; _drag.fromTier=fromTier||null;
}
function _commitDrop(toTier, refKey){
  if(!_drag.key) return;
  const key=_drag.key;
  _ensure(_mode);
  /* remove from wherever it is */
  for(const tier of _data[_mode]) tier.items=tier.items.filter(k=>k!==key);
  /* add to tier or leave in pool */
  if(toTier){
    const tier=_data[_mode].find(t=>t.id===toTier);
    if(tier){
      if(refKey){ const idx=tier.items.indexOf(refKey); if(idx>=0){ tier.items.splice(idx,0,key); }else{ tier.items.push(key); } }
      else tier.items.push(key);
    }
  }
  _drag.key=null; _drag.fromTier=null;
  _save(_mode); _render();
}

function _bindEvents(container){
  /* HTML5 drag — items + row reorder */
  container.addEventListener('dragstart', e=>{
    const item=e.target.closest('.ti-item');
    if(item){
      _startDrag(item.dataset.key, item.closest('[data-drop-tier]')?.dataset.dropTier||null);
      e.dataTransfer.effectAllowed='move';
      e.dataTransfer.setData('text/plain', item.dataset.key);
      setTimeout(()=>item.classList.add('ti-dragging'),0);
      return;
    }
    const lbl=e.target.closest('.ti-label');
    if(lbl){
      const row=lbl.closest('.ti-row'); if(!row) return;
      _drag.rowId=row.dataset.tierId;
      _drag.lblMoved=false;
      e.dataTransfer.effectAllowed='move';
      e.dataTransfer.setData('text/x-tier-row', _drag.rowId);
      setTimeout(()=>row.classList.add('ti-row-dragging'),0);
    }
  });
  container.addEventListener('dragend', e=>{
    const item=e.target.closest('.ti-item'); if(item) item.classList.remove('ti-dragging');
    container.querySelectorAll('.drag-over,.ti-row-over,.ti-row-dragging').forEach(el=>{
      el.classList.remove('drag-over','ti-row-over','ti-row-dragging');
    });
    if(_drag.rowId) _drag.lblMoved=true;
    _drag.rowId=null;
  });
  container.addEventListener('dragover', e=>{
    if(_drag.rowId){
      const row=e.target.closest('.ti-row');
      if(!row||row.dataset.tierId===_drag.rowId) return;
      e.preventDefault();
      container.querySelectorAll('.ti-row-over').forEach(el=>el.classList.remove('ti-row-over'));
      row.classList.add('ti-row-over');
      return;
    }
    const zone=e.target.closest('[data-drop-tier], [data-pool]'); if(!zone) return;
    e.preventDefault(); e.dataTransfer.dropEffect='move';
    zone.classList.add('drag-over');
  });
  container.addEventListener('dragleave', e=>{
    if(_drag.rowId) return;
    const zone=e.target.closest('[data-drop-tier], [data-pool]'); if(!zone) return;
    if(!zone.contains(e.relatedTarget)) zone.classList.remove('drag-over');
  });
  container.addEventListener('drop', e=>{
    if(_drag.rowId){
      const row=e.target.closest('.ti-row');
      if(!row||row.dataset.tierId===_drag.rowId){ _drag.rowId=null; return; }
      e.preventDefault();
      container.querySelectorAll('.ti-row-over').forEach(el=>el.classList.remove('ti-row-over'));
      _ensure(_mode);
      const tiers=_data[_mode];
      const fromIdx=tiers.findIndex(t=>t.id===_drag.rowId);
      const toIdx=tiers.findIndex(t=>t.id===row.dataset.tierId);
      if(fromIdx>=0&&toIdx>=0){ const [moved]=tiers.splice(fromIdx,1); tiers.splice(toIdx,0,moved); }
      _drag.rowId=null; _save(_mode); _render();
      return;
    }
    const zone=e.target.closest('[data-drop-tier], [data-pool]'); if(!zone) return;
    e.preventDefault(); zone.classList.remove('drag-over');
    const key=e.dataTransfer.getData('text/plain')||_drag.key; if(!key) return;
    _drag.key=key;
    const toTier=zone.dataset.dropTier||null;
    const refItem=e.target.closest('.ti-item');
    _commitDrop(toTier, refItem&&toTier?refItem.dataset.key:null);
  });

  /* touch drag (pointer events) */
  let _ptItem=null, _ptGhost=null;
  container.addEventListener('pointerdown', e=>{
    const item=e.target.closest('.ti-item'); if(!item) return;
    _ptItem=item;
    item.setPointerCapture(e.pointerId);
    const rect=item.getBoundingClientRect();
    _ptGhost=item.cloneNode(true);
    _ptGhost.className='ti-item ti-ghost';
    _ptGhost.style.width=rect.width+'px';
    _ptGhost.style.left=rect.left+'px';
    _ptGhost.style.top=rect.top+'px';
    document.body.appendChild(_ptGhost);
    item.classList.add('ti-dragging');
    _startDrag(item.dataset.key, item.closest('[data-drop-tier]')?.dataset.dropTier||null);
    e.preventDefault();
  },{passive:false});
  container.addEventListener('pointermove', e=>{
    if(!_ptItem) return;
    if(_ptGhost){ _ptGhost.style.left=(e.clientX-30)+'px'; _ptGhost.style.top=(e.clientY-35)+'px'; }
    e.preventDefault();
  },{passive:false});
  container.addEventListener('pointerup', e=>{
    if(!_ptItem) return;
    if(_ptGhost){ _ptGhost.remove(); _ptGhost=null; }
    _ptItem.classList.remove('ti-dragging');
    const el=document.elementFromPoint(e.clientX,e.clientY);
    const zone=el&&(el.closest('[data-drop-tier]')||el.closest('[data-pool]'));
    const refItem=el&&el.closest('.ti-item');
    _commitDrop(zone?zone.dataset.dropTier||null:null, refItem&&zone?refItem.dataset.key:null);
    _ptItem=null;
  });
  container.addEventListener('pointercancel', ()=>{
    if(_ptGhost){ _ptGhost.remove(); _ptGhost=null; }
    if(_ptItem){ _ptItem.classList.remove('ti-dragging'); _ptItem=null; }
    _drag.key=null;
  });
}

/* ---- tier management ---- */
function _addTier(){
  _ensure(_mode);
  const id='tier-'+Date.now();
  const colors=['#e84393','#00cec9','#f9ca24','#6ab04c','#eb4d4b','#be2edd'];
  const color=colors[_data[_mode].length%colors.length];
  _data[_mode].push({id, label:'?', color, items:[]});
  _save(_mode); _render();
  /* open cfg panel and focus label input */
  setTimeout(()=>{
    const rows=[..._md.q('.ti-board').querySelectorAll('.ti-row')];
    const last=rows[rows.length-2]; // last before add-row
    if(last){
      const panel=last.querySelector('.ti-cfg-panel'); if(panel) panel.hidden=false;
      const inp=last.querySelector('.ti-label-inp'); if(inp){ inp.focus(); inp.setSelectionRange(inp.value.length,inp.value.length); }
    }
  },50);
}
function _moveTier(id, dir){
  _ensure(_mode);
  const tiers=_data[_mode];
  const idx=tiers.findIndex(t=>t.id===id); if(idx<0) return;
  const to=idx+dir;
  if(to<0||to>=tiers.length) return;
  const [t]=tiers.splice(idx,1); tiers.splice(to,0,t);
  _save(_mode); _render();
}
function _delTier(id){
  _ensure(_mode);
  _data[_mode]=_data[_mode].filter(t=>t.id!==id);
  _save(_mode); _render();
}

/* ---- board event delegation ---- */
function _boardEvents(wrap){
  _bindEvents(wrap);
  wrap.addEventListener('change', e=>{
    const cp=e.target.closest('.ti-color-pick'); if(!cp) return;
    _ensure(_mode);
    const tier=_data[_mode].find(t=>t.id===cp.dataset.tid); if(!tier) return;
    tier.color=cp.value;
    const row=cp.closest('.ti-row');
    const lbl=row&&row.querySelector('.ti-label'); if(lbl) lbl.style.background=cp.value;
    _save(_mode);
  });
  wrap.addEventListener('input', e=>{
    const inp=e.target.closest('.ti-label-inp'); if(!inp) return;
    _ensure(_mode);
    const row=inp.closest('.ti-row'); if(!row) return;
    const tier=_data[_mode].find(t=>t.id===row.dataset.tierId); if(!tier) return;
    tier.label=inp.value.slice(0,20);
    const span=row.querySelector('.ti-label-txt');
    if(span){
      span.textContent=tier.label;
      const {fontSize:lfs}=_labelDims(tier.label);
      span.style.fontSize=lfs+'px';
      span.style.color=_textColor(tier.color);
    }
    const maxLw=Math.max(..._data[_mode].map(t=>_labelDims(t.label).width));
    wrap.querySelectorAll('.ti-label').forEach(el=>{ el.style.width=maxLw+'px'; el.style.minWidth=maxLw+'px'; });
    _save(_mode);
  });
  function _openCfgPanel(row){
    if(!row) return;
    const panel=row.querySelector('.ti-cfg-panel'); if(!panel) return;
    wrap.querySelectorAll('.ti-cfg-panel').forEach(p=>p.hidden=true);
    panel.hidden=false;
    const inp=panel.querySelector('.ti-label-inp'); if(inp){ inp.focus(); inp.setSelectionRange(inp.value.length,inp.value.length); }
  }
  wrap.addEventListener('click', e=>{
    const lbl=e.target.closest('.ti-label');
    if(lbl&&!e.target.closest('.ti-cfg-panel')){
      if(_drag.lblMoved){ _drag.lblMoved=false; return; }
      _openCfgPanel(lbl.closest('.ti-row')); return;
    }
    const cfgBtn=e.target.closest('.ti-cfg-btn');
    if(cfgBtn){
      const row=cfgBtn.closest('.ti-row'); if(!row) return;
      const panel=row.querySelector('.ti-cfg-panel'); if(!panel) return;
      const willOpen=panel.hidden;
      wrap.querySelectorAll('.ti-cfg-panel').forEach(p=>p.hidden=true);
      panel.hidden=!willOpen;
      if(!panel.hidden){ const inp=panel.querySelector('.ti-label-inp'); if(inp){ inp.focus(); inp.setSelectionRange(inp.value.length,inp.value.length); } }
      return;
    }
    const moveBtn=e.target.closest('.ti-move-btn');
    if(moveBtn){ _moveTier(moveBtn.dataset.tid, +moveBtn.dataset.dir); return; }
    const del=e.target.closest('.ti-del-tier'); if(!del) return;
    _delTier(del.dataset.tid);
  });
  /* close cfg panel when clicking outside */
  document.addEventListener('click', function _closeCfg(e){
    if(!wrap.isConnected){ document.removeEventListener('click',_closeCfg); return; }
    if(e.target.closest('.ti-cfg-panel')||e.target.closest('.ti-cfg-btn')||e.target.closest('.ti-label')) return;
    wrap.querySelectorAll('.ti-cfg-panel').forEach(p=>p.hidden=true);
  });
}

/* ---- canvas export ---- */
async function _export(){
  _ensure(_mode);
  const tiers=_data[_mode].filter(t=>t.items.length);
  if(!tiers.length){ toast('Nenhum tier tem itens para exportar.'); return; }

  const ITSZ=64, GAP=4, PAD=8, MAX_W=1200;

  /* canvas auxiliar para medir texto antes do layout */
  const cvs=document.createElement('canvas');
  const ctx=cvs.getContext('2d');

  /* calcula fonte e largura do label box — igual ao _labelDims da UI */
  const computeLbl=(label)=>{
    if(!label) return {fontSize:22, bw:84};
    const words=label.split(/\s+/).filter(Boolean);
    for(const fs of [22,18,14,10]){
      ctx.font='bold '+fs+'px sans-serif';
      const maxW=Math.max(...words.map(w=>ctx.measureText(w).width),0);
      if(maxW+20<=150||fs===10) return {fontSize:fs, bw:Math.max(72,Math.ceil(maxW)+20)};
    }
    return {fontSize:10, bw:150};
  };

  const lblDims=tiers.map(t=>computeLbl(t.label));
  const LBSZ=Math.max(...lblDims.map(d=>d.bw))+6; // uniforme para todos os tiers

  /* layout */
  const tierRows=tiers.map((t,i)=>({tier:t, lbl:lblDims[i], items:t.items.map(_findItem).filter(Boolean)}));
  const maxItems=Math.max(...tierRows.map(r=>r.items.length));
  const COLS=Math.max(1,Math.min(maxItems,Math.floor((MAX_W-LBSZ-PAD*2-GAP)/(ITSZ+GAP))));
  const W=Math.max(500, LBSZ+PAD*2+GAP+COLS*(ITSZ+GAP));
  const ITEM_ROW_H=ITSZ+18+GAP;
  const rows=tierRows.map(r=>{
    const nrows=Math.max(1,Math.ceil(r.items.length/COLS));
    return {...r, nrows, tierH:nrows*ITEM_ROW_H+GAP*2};
  });
  const H=rows.reduce((s,r)=>s+r.tierH+GAP, PAD+40);

  cvs.width=W; cvs.height=H;

  ctx.fillStyle='#0d1a12';
  ctx.fillRect(0,0,W,H);
  ctx.fillStyle='rgba(255,255,255,.35)';
  ctx.font='bold 13px sans-serif';
  ctx.textAlign='left'; ctx.textBaseline='top';
  ctx.fillText('DASHBEAT — TIERS · '+MODE_LBL[_mode].toUpperCase(), PAD, PAD+2);

  /* load images */
  const imgCache=new Map();
  const allCovers=[...new Set(rows.flatMap(r=>r.items.map(i=>i&&i.cover)).filter(Boolean))];
  await Promise.all(allCovers.map(url=>new Promise(res=>{
    const img=new Image(); img.crossOrigin='anonymous';
    img.onload=()=>{ imgCache.set(url,img); res(); };
    img.onerror=()=>res();
    img.src=url;
  })));

  const drawRR=(x,y,w,h,r)=>{
    ctx.beginPath(); ctx.moveTo(x+r,y); ctx.lineTo(x+w-r,y);
    ctx.quadraticCurveTo(x+w,y,x+w,y+r); ctx.lineTo(x+w,y+h-r);
    ctx.quadraticCurveTo(x+w,y+h,x+w-r,y+h); ctx.lineTo(x+r,y+h);
    ctx.quadraticCurveTo(x,y+h,x,y+h-r); ctx.lineTo(x,y+r);
    ctx.quadraticCurveTo(x,y,x+r,y); ctx.closePath();
  };

  let y=PAD+28;
  for(const {tier,lbl,items,tierH} of rows){
    /* label box */
    ctx.fillStyle=tier.color;
    drawRR(PAD, y, LBSZ-4, tierH, 6); ctx.fill();

    /* label texto: contraste automático (preto ou branco) */
    const words=tier.label?tier.label.split(/\s+/).filter(Boolean):['?'];
    ctx.font='bold '+lbl.fontSize+'px sans-serif';
    ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.fillStyle=_textColor(tier.color);
    const lineH=lbl.fontSize*1.25;
    let ty=y+tierH/2-(words.length-1)*lineH/2;
    for(const word of words){ ctx.fillText(word, PAD+(LBSZ-4)/2, ty); ty+=lineH; }
    ctx.textAlign='left'; ctx.textBaseline='top';

    /* items em grid */
    for(let i=0;i<items.length;i++){
      const item=items[i];
      const col=i%COLS, row=Math.floor(i/COLS);
      const ix=PAD+LBSZ+GAP+col*(ITSZ+GAP);
      const iy=y+GAP+row*ITEM_ROW_H;
      const img=item.cover&&imgCache.get(item.cover);
      if(img){
        ctx.save(); drawRR(ix,iy,ITSZ,ITSZ,4); ctx.clip();
        ctx.drawImage(img,ix,iy,ITSZ,ITSZ);
        ctx.restore();
      } else {
        ctx.fillStyle='rgba(255,255,255,.12)';
        drawRR(ix,iy,ITSZ,ITSZ,4); ctx.fill();
        ctx.fillStyle='rgba(255,255,255,.4)';
        ctx.font='bold 20px sans-serif';
        ctx.textAlign='center'; ctx.textBaseline='middle';
        ctx.fillText((item.name[0]||'?').toUpperCase(), ix+ITSZ/2, iy+ITSZ/2);
        ctx.textAlign='left'; ctx.textBaseline='top';
      }
      ctx.fillStyle='rgba(255,255,255,.75)';
      ctx.font='10px sans-serif';
      const nm=item.name.length>9?item.name.slice(0,8)+'…':item.name;
      ctx.textAlign='center';
      ctx.fillText(nm, ix+ITSZ/2, iy+ITSZ+2);
      ctx.textAlign='left';
    }
    y+=tierH+GAP;
  }

  const a=document.createElement('a');
  a.href=cvs.toDataURL('image/png');
  a.download='tiers-'+_mode+'-'+new Date().toISOString().slice(0,10)+'.png';
  a.click();
  toast('Imagem baixada!');
}

/* ---- open/close page ---- */
function closeTiers(goBack=true){
  const pg=document.getElementById('tiers-pg'); if(!pg) return;
  pg.classList.remove('ti-pg-on');
  document.body.classList.remove('ti-pg-open');
  _md=null;
  setTimeout(()=>{ if(!pg.classList.contains('ti-pg-on')) pg.hidden=true; },280);
  if(goBack&&location.hash==='#tiers') history.back();
  if(window._tiersPop){ window.removeEventListener('popstate',window._tiersPop); window._tiersPop=null; }
}

function openTiers(){
  if(!T||!T.length){ toast('Nenhuma faixa na playlist.'); return; }

  /* reuse or create page element */
  let pg=document.getElementById('tiers-pg');
  if(!pg){ pg=document.createElement('div'); pg.id='tiers-pg'; pg.hidden=true; document.body.appendChild(pg); }
  pg.innerHTML='';

  /* ---- header ---- */
  const hdr=document.createElement('div'); hdr.id='tiers-pg-hdr';

  const backBtn=document.createElement('button'); backBtn.className='dbtn ti-pg-back'; backBtn.type='button';
  backBtn.innerHTML='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M10 3L5 8l5 5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Voltar</span>';
  backBtn.addEventListener('click',()=>closeTiers());

  const titleEl=document.createElement('div'); titleEl.className='ti-pg-ttl';
  titleEl.innerHTML='<span>Tiers</span><span class="ti-pg-sub">'+(_plFilterName?'Playlist: '+esc(_plFilterName):'Catálogo')+'</span>';

  const tabsSlot=document.createElement('div'); tabsSlot.className='ti-tabs-slot';

  const expBtn=document.createElement('button'); expBtn.className='dbtn'; expBtn.type='button';
  expBtn.innerHTML='<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 2v9M4.5 7.5 8 11l3.5-3.5M2.5 13.5h11" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Baixar imagem</span>';
  expBtn.addEventListener('click',_export);

  const tabBtns=[];
  MODES.forEach(m=>{
    const btn=document.createElement('button');
    btn.className='ti-tab'+(m===_mode?' on':'');
    btn.textContent=MODE_LBL[m]; btn.dataset.m=m; btn.type='button';
    btn.addEventListener('click',()=>{
      _mode=m; _items=_buildItems(_mode); _ensure(_mode);
      tabBtns.forEach(b=>b.classList.toggle('on',b.dataset.m===m));
      _render();
    });
    tabBtns.push(btn);
  });
  tabBtns.forEach(b=>tabsSlot.appendChild(b));
  tabsSlot.appendChild(expBtn);

  hdr.appendChild(backBtn);
  hdr.appendChild(titleEl);
  hdr.appendChild(tabsSlot);
  pg.appendChild(hdr);

  /* ---- body ---- */
  const body=document.createElement('div'); body.id='tiers-pg-body';
  const wrap=document.createElement('div'); wrap.className='ti-wrap';
  const board=document.createElement('div'); board.className='ti-board';
  const pool=document.createElement('div'); pool.className='ti-pool';
  pool.innerHTML='<div class="ti-pool-hd">Não classificados</div><div class="ti-pool-items" data-pool="1"></div><p class="ti-pool-ph" style="color:var(--ink-3);font-size:var(--fs-sm);margin:4px 0 0">Todos os itens já foram classificados.</p>';
  wrap.appendChild(board); wrap.appendChild(pool);
  body.appendChild(wrap);
  pg.appendChild(body);

  /* fake _md */
  _md={q:sel=>pg.querySelector(sel), m:pg};

  /* show */
  if(typeof window.setTabScroll==='function') window.setTabScroll(window.scrollY);
  if(location.hash!=='#tiers') history.pushState({tiersOpen:true},'','#tiers');
  document.body.classList.add('ti-pg-open');
  pg.hidden=false;
  requestAnimationFrame(()=>pg.classList.add('ti-pg-on'));

  /* back button via browser */
  const _pop=()=>{ if(location.hash!=='#tiers') closeTiers(false); };
  window._tiersPop=_pop;
  window.addEventListener('popstate',_pop);

  _items=_buildItems(_mode); _ensure(_mode);
  _boardEvents(wrap);
  _render();
}

/* ---- toolbar button ---- */
(function(){
  const btn=document.getElementById('dt-tiers');
  if(!btn) return;
  const tierIcon='<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="1" y="1.5" width="14" height="4" rx="1.5" stroke="currentColor" stroke-width="1.4"/><rect x="1" y="6.5" width="14" height="4" rx="1.5" stroke="currentColor" stroke-width="1.4"/><rect x="1" y="11.5" width="14" height="3" rx="1.5" stroke="currentColor" stroke-width="1.4"/></svg>';
  btn.innerHTML=tierIcon+'<span>Tiers</span>';
  btn.addEventListener('click', openTiers);
})();

window.openTiers = openTiers;
window.closeTiers = closeTiers;

document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  const pg = document.getElementById('tiers-pg');
  if (!pg || !pg.classList.contains('ti-pg-on')) return;
  if (document.querySelector('.mbg.on') || document.querySelector('.ms.open')) return;
  e.stopPropagation();
  closeTiers(false);
}, true);

})();
