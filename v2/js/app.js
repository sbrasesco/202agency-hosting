/* 202 Agency · comportamiento de la página (animaciones, scroll, plano, test, formulario, idiomas).
   Para cambiar textos no hace falta tocar este archivo: usa js/contenido.js (ES), js/contenido.en.js (EN) o js/contenido.pt.js (PT) y los HTML de cada idioma. */

{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const root=document.documentElement.dataset.root||'';
const U=Object.assign({
  stage:'Etapa', of:'de', room:'Estancia', planLabel:'202A · Planta general',
  founded:'Fundación', yearTbd:'[año]', hq:'Sede', cityTbd:'[ciudad]', scope:'Ámbito', scopeVal:'ES · PT',
  durationHint:'duración orientativa', includes:'Incluye', deliverable:'Entregable', startHere:'Empezar por aquí',
  faqTitle:'Preguntas frecuentes', close:'Cerrar', selectLang:'Seleccionar idioma',
  phases:['Boceto','Plano','Showroom','Obra'], sample:'Muestra',
  pauseVideo:'Pausar vídeo', playVideo:'Reproducir vídeo',
  brandLabel:'Marca', brandPh:'Nombre de la marca', brandMsgPh:'Cuéntanos qué ofrece tu marca y qué te gustaría conseguir.',
  proLabel:'Empresa', proPh:'Nombre de la empresa', proMsgPh:'Cuéntanos en qué proyecto estás trabajando y qué necesitas.',
  roleBrand:'Marca', rolePro:'Profesional',
  errFields:'Completa tu nombre, un email válido y tu mensaje para enviar.',
  sending:'Enviando mensaje...', sendingBtn:'Enviando...', sendBtn:'Enviar',
  sentOk:'Mensaje enviado. Gracias por escribirnos.',
  sendErr:'No se pudo enviar el mensaje. Inténtalo de nuevo más tarde.',
  dlTitle:'Descargar catálogo', dlLead:'Déjanos tu email para acceder al catálogo',
  dlName:'Nombre', dlNamePh:'Tu nombre', dlCo:'Empresa o estudio (opcional)', dlCoPh:'Nombre de tu estudio o empresa',
  dlMail:'Email', dlMailPh:'nombre@empresa.com', dlBtn:'Descargar PDF',
  dlSending:'Preparando...', dlErr:'Introduce tu nombre y un email válido.',
  dlReady:'Descarga iniciada.', dlAgain:'Descargar manualmente',
  dlQueued:'Solicitud registrada. Te enviaremos este catálogo por email lo antes posible.'
}, typeof ui!=='undefined'?ui:{});

// ---------- content ----------
const sheetPic=(base,cls,alt,bnFile)=>{
  if(bnFile){
    const file=cls==='sk'?bnFile:base;
    const stem=file.replace(/\.[^.]+$/,'');
    return `<picture><source type="image/webp" srcset="${root}img/${stem}.webp"><img class="${cls}" src="${root}img/${file}" alt="${alt}" loading="lazy" decoding="async" width="1200" height="797"></picture>`;
  }
  if(base.startsWith('lam')){
    const n=cls==='sk'?base+'_s':base;
    return `<picture><source type="image/avif" srcset="${root}img/${n}-640.avif 640w,${root}img/${n}-768.avif 768w" sizes="(max-width:760px) 90vw,760px"><source type="image/webp" srcset="${root}img/${n}-640.webp 640w,${root}img/${n}-768.webp 768w" sizes="(max-width:760px) 90vw,760px"><img class="${cls}" src="${root}img/${n}.jpg" alt="${alt}" loading="lazy" decoding="async" width="1024" height="768"></picture>`;
  }
  const n=cls==='sk'?base+'_sketch':base;
  return `<picture><source type="image/avif" srcset="${root}img/${n}.avif"><source type="image/webp" srcset="${root}img/${n}.webp"><img class="${cls}" src="${root}img/${n}.jpg" alt="${alt}" loading="lazy" decoding="async" width="1024" height="768"></picture>`;
};
const track=$('#track');
if(track&&typeof sheets!=='undefined'){
  track.innerHTML=sheets.map((s,i)=>{const code=s[4]||String(i+1), img=s[5]||`lam${i+1}`, bn=s[6]||'';return `<article class="sheet"><div class="ph"><h3 class="tag">${s[0]}</h3>${sheetPic(img,'sk','',bn)}${sheetPic(img,'ok',s[3],bn)}</div><div class="cart"><div><p>${s[1]}</p></div><div class="no">${U.stage}<b>${code}</b>${U.of} ${sheets.length}</div></div></article>`}).join('');
}
const sheetEls=$$('#track .sheet');

const roomsEl=$('#rooms'), rcard=$('#rcard'), rms=$$('.plan .rm');
if(roomsEl&&rcard&&typeof rooms!=='undefined'){
  roomsEl.innerHTML=rooms.map((r,i)=>`<button type="button" data-r="${i}" aria-pressed="${!i}">${String(i+1).padStart(2,'0')} · ${r[0]}</button>`).join('');
  const showRoom=i=>{const r=rooms[i];rcard.innerHTML=`<div class="hd"><span>${U.room} ${String(i+1).padStart(2,'0')} ${U.of} 06</span><span>${U.planLabel}</span></div><div class="bd swap"><div class="num">${String(i+1).padStart(2,'0')}</div><h3>${r[0]} · ${r[1]}</h3>${r[2]?`<p>${r[2]}</p>`:''}<dl>${r[3].map(x=>`<dt>${x[0]}</dt><dd>${x[1]}</dd>`).join('')}</dl></div>`;
    rms.forEach(x=>x.classList.toggle('on',x.dataset.r==i));$$('#rooms button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.r==i))};
  roomsEl.addEventListener('click',e=>{const b=e.target.closest('button');if(b)showRoom(+b.dataset.r)});
  rms.forEach(x=>{x.addEventListener('click',()=>showRoom(+x.dataset.r));x.addEventListener('pointerenter',()=>showRoom(+x.dataset.r))});
  showRoom(0);
}

const optsEl=$('#opts');
if(optsEl&&typeof opts!=='undefined'){
  const renderBlk=b=>`<div class="opt-blk"><h4>${b.title}</h4>${b.items?`<ul>${b.items.map(x=>`<li>${x}</li>`).join('')}</ul>`:(b.paras||[]).map(p=>`<p>${p}</p>`).join('')}</div>`;
  optsEl.innerHTML=opts.map((o,i)=>{
    if(Array.isArray(o)){
      return `<div class="opt${i?'':' open'} rv"><button type="button" aria-expanded="${!i}" aria-controls="op${i}"><h3>${o[1]}</h3><span class="tag">${o[2]} · ${U.durationHint}</span><span class="pm"><svg viewBox="0 0 14 14" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M7 1V13M1 7H13"/></svg></span></button><div class="body" id="op${i}"><div><div class="inner"><div><h4>${U.includes}</h4><ul>${o[3].map(x=>`<li>${x}</li>`).join('')}</ul></div><div><h4>${U.deliverable}</h4><p>${o[4]}</p></div><a class="btn wine cta" href="marcas.html#contacto">${U.startHere}</a></div></div></div></div>`;
    }
    const left=(o.left||[]).map(renderBlk).join('');
    const deliv=o.deliverable?renderBlk(o.deliverable):'';
    const dur=o.duration?`<div class="opt-blk opt-dur"><h4>${o.duration.title}</h4>${(o.duration.paras||[]).map(p=>`<p>${p}</p>`).join('')}</div>`:'';
    return `<div class="opt${i?'':' open'} rv"><button type="button" aria-expanded="${!i}" aria-controls="op${i}"><h3>${o.title}</h3><span class="tag">${o.tag||''}</span><span class="pm"><svg viewBox="0 0 14 14" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M7 1V13M1 7H13"/></svg></span></button><div class="body" id="op${i}"><div><div class="inner rich">${o.intro?`<p class="opt-intro">${o.intro}</p>`:''}<div class="opt-grid"><div class="opt-col">${left}</div><div class="opt-col">${deliv}${dur}<a class="btn wine opt-cta" href="marcas.html#contacto">${o.cta||U.startHere}</a></div></div></div></div></div></div>`;
  }).join('');
  optsEl.addEventListener('click',e=>{
    const b=e.target.closest('.opt button'); if(!b)return;
    const o=b.parentElement, open=!o.classList.contains('open');
    $$('.opt').forEach(x=>{x.classList.remove('open');x.querySelector('button').setAttribute('aria-expanded','false')});
    if(open){o.classList.add('open');b.setAttribute('aria-expanded','true')}
  });
}

const faqHtml=typeof qs!=='undefined'?qs.map((q,i)=>`<details${i?'':' open'}><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join(''):'';
const qaEl=$('#qa');
if(qaEl&&faqHtml)qaEl.innerHTML=faqHtml;
const faqTriggers=$$('[data-faq]');
if(faqTriggers.length&&faqHtml){
  const dlg=document.createElement('dialog');
  dlg.className='faq-modal';dlg.id='faq-modal';dlg.setAttribute('aria-labelledby','faq-title');dlg.setAttribute('data-lenis-prevent','');
  dlg.innerHTML=`<div class="faq-head"><h2 id="faq-title">${U.faqTitle}</h2><button type="button" class="faq-close" aria-label="${U.close}"><svg width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13"/></svg></button></div><div class="faq-body"><div class="qa">${faqHtml}</div></div>`;
  document.body.appendChild(dlg);
  dlg.querySelector('.faq-close').addEventListener('click',()=>dlg.close());
  dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
  faqTriggers.forEach(a=>a.addEventListener('click',e=>{e.preventDefault();if(!dlg.open)dlg.showModal()}));
}

// ---------- hero & nav ----------
const nav=$('#nav'), hero=$('#hero');
if(hero&&!reduce&&matchMedia('(hover:hover)').matches){
  setTimeout(()=>{
    hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();hero.style.setProperty('--mx',(e.clientX-r.left+r.width*.04)+'px');hero.style.setProperty('--my',(e.clientY-r.top+r.height*.04)+'px');hero.classList.add('lens')});
    hero.addEventListener('pointerleave',()=>hero.classList.remove('lens'));
  },3200);
} else {const h=$('.hint');if(h)h.style.display='none'}
const burger=$('#burger'), links=$('#links');
if(burger&&links){
  burger.addEventListener('click',()=>{const o=links.classList.toggle('open');burger.setAttribute('aria-expanded',o);if(nav)nav.classList.add('solid')});
  links.addEventListener('click',e=>{if(e.target.closest('a')){links.classList.remove('open');burger.setAttribute('aria-expanded','false')}});
}

// ---------- selector de idioma ----------
const flags={
  en:`<svg viewBox='0 0 60 40' width='100%' height='100%'><rect width='60' height='40' fill='#012169'/><path d='M0 0l60 40M60 0L0 40' stroke='#fff' stroke-width='8'/><path d='M0 0l60 40M60 0L0 40' stroke='#c8102e' stroke-width='4'/><path d='M30 0v40M0 20h60' stroke='#fff' stroke-width='13'/><path d='M30 0v40M0 20h60' stroke='#c8102e' stroke-width='8'/></svg>`,
  es:`<svg viewBox='0 0 3 2' width='100%' height='100%'><rect width='3' height='2' fill='#c60b1e'/><rect y='0.5' width='3' height='1' fill='#ffc400'/></svg>`,
  pt:`<svg viewBox='0 0 3 2' width='100%' height='100%'><rect width='3' height='2' fill='#da291c'/><rect width='1.2' height='2' fill='#046a38'/><circle cx='1.2' cy='1' r='0.42' fill='#ffe900' stroke='#046a38' stroke-width='0.08'/></svg>`
};
const path=location.pathname;
const base=path.startsWith('/v2/')?'/v2/':'/';
const pageFile=path.endsWith('/marcas.html')?'marcas.html':path.endsWith('/profesionales.html')?'profesionales.html':'';
const langs=[
  {code:'es',name:'Español',href:base+pageFile},
  {code:'en',name:'English',href:base+'en/'+pageFile},
  {code:'pt',name:'Português',href:base+'pt/'+pageFile}
];
const docLang=(document.documentElement.lang||'es').slice(0,2).toLowerCase();
const current=langs.some(l=>l.code===docLang)?docLang:'es';
const closeLangs=()=>$$('[data-lang] .lang-menu').forEach(m=>{m.hidden=true;m.previousElementSibling.setAttribute('aria-expanded','false')});
$$('[data-lang]').forEach(slot=>{
  const cur=langs.find(l=>l.code===current);
  slot.innerHTML=`<button class="lang-btn" type="button" aria-label="${U.selectLang}: ${cur.name}" aria-haspopup="menu" aria-expanded="false" title="${cur.name}"><span class="flag" aria-hidden="true">${flags[cur.code]}</span></button><div class="lang-menu" role="menu" hidden>${langs.map(l=>`<a role="menuitem" href="${l.href}"${l.code===current?' aria-current="true"':''}><span class="flag" aria-hidden="true">${flags[l.code]}</span><span>${l.name}</span></a>`).join('')}</div>`;
  const btn=slot.querySelector('.lang-btn'), menu=slot.querySelector('.lang-menu');
  btn.addEventListener('click',()=>{
    const open=menu.hidden;
    closeLangs();
    if(open){menu.hidden=false;btn.setAttribute('aria-expanded','true')}
  });
  slot.addEventListener('keydown',e=>{if(e.key==='Escape'){menu.hidden=true;btn.setAttribute('aria-expanded','false');btn.focus()}});
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLangs()});
document.addEventListener('click',e=>{if(!e.target.closest('[data-lang]'))closeLangs()});

// ---------- scroll scenes ----------
const travel=$('#travel'), beats=$$('#beats li'), closing=$('#closing'), tbn=$('#tbn'), tbt=$('#tbt');
const phases=U.phases;
let brushLayers=[], brushPasses=[];
const frameEl=travel?travel.querySelector('.frame'):null;
if(frameEl){
  const bImgs=['hero_sketch','architect_bn','materiales','hero'];
  // 4 ordered continuous back-and-forth passes per image: [x1,y1,x2,y2] in 640x680
  // 0: horizontal (already painted), 1: vertical top-to-bottom, 2: horizontal L->R / R->L, 3: angled diagonal
  const bDefs=[
    {f:'btex-h',passes:[[36,118,604,112],[608,256,32,262],[34,398,606,392],[602,538,38,544]]},
    {f:'btex-v',passes:[[116,32,122,648],[254,650,248,30],[388,32,394,648],[522,646,516,36]]},
    {f:'btex-h',passes:[[32,116,608,122],[610,258,30,252],[34,398,606,404],[604,540,36,534]]},
    {f:'btex-d',passes:[[30,178,610,82],[612,216,28,322],[30,456,610,356],[608,494,34,596]]}
  ];
  // 11 parallel bristle ribbons per pass: [perpOffset, width, startTrim, endTrim, dash]
  const bristles=[
    [-64, 5, .06, .08, ''],
    [-53, 9, .03, .05, ''],
    [-41,14, .01, .02, ''],
    [-27,20, .00, .01, ''],
    [-12,24, .02, .00, ''],
    [  2,26, .00, .02, ''],
    [ 16,23, .01, .00, ''],
    [ 30,18, .00, .03, ''],
    [ 43,12, .02, .01, ''],
    [ 55, 8, .05, .04, ''],
    [ 65, 4, .09, .07, '']
  ];
  const makePass=(x1,y1,x2,y2,idx,pIdx)=>{
    const dx=x2-x1, dy=y2-y1, len=Math.hypot(dx,dy)||1;
    const ux=dx/len, uy=dy/len, nx=-uy, ny=ux;
    const initOff=(idx===0||reduce)?0:1;
    return `<g class="bp" data-p="${pIdx}">${bristles.map(([off,w,st,en],bi)=>{
      const j=((idx*17+pIdx*13+bi*7)%11-5)*1.4;
      const sOff=st+((bi*3+pIdx)%4)*0.012, eOff=en+((bi*5+idx)%4)*0.012;
      const ax=x1+dx*sOff+nx*(off+j), ay=y1+dy*sOff+ny*(off+j);
      const bx=x2-dx*eOff+nx*(off-j*.7), by=y2-dy*eOff+ny*(off-j*.7);
      const cx=(ax+bx)/2+nx*(((bi%3)-1)*4.5), cy=(ay+by)/2+ny*(((bi%3)-1)*4.5);
      return `<path class="bs" d="M ${ax.toFixed(1)},${ay.toFixed(1)} Q ${cx.toFixed(1)},${cy.toFixed(1)} ${bx.toFixed(1)},${by.toFixed(1)}" stroke-width="${w}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${initOff}"/>`;
    }).join('')}</g>`;
  };
  const ns='http://www.w3.org/2000/svg';
  const svg=document.createElementNS(ns,'svg');
  svg.setAttribute('class','brush-stage');
  svg.setAttribute('viewBox','0 0 640 680');
  svg.setAttribute('aria-hidden','true');
  svg.innerHTML=`<defs>
    <filter id="btex-h" x="-12%" y="-12%" width="124%" height="124%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.014 0.17" numOctaves="3" seed="7" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="22" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <filter id="btex-v" x="-12%" y="-12%" width="124%" height="124%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.17 0.014" numOctaves="3" seed="19" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="22" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <filter id="btex-d" x="-12%" y="-12%" width="124%" height="124%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.06 0.12" numOctaves="3" seed="31" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="20" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    ${bDefs.map((def,idx)=>`<mask id="bmask-${idx}" maskUnits="userSpaceOnUse" x="0" y="0" width="640" height="680"><rect width="640" height="680" fill="black"/><g filter="url(#${def.f})" fill="none" stroke="white" stroke-linecap="butt">${def.passes.map((pt,pIdx)=>makePass(pt[0],pt[1],pt[2],pt[3],idx,pIdx)).join('')}</g></mask>`).join('')}
  </defs>${bImgs.map((stem,idx)=>`<g class="blayer" mask="url(#bmask-${idx})" opacity="${reduce?(idx===3?1:0):(idx===0?1:0)}"><image href="${root}img/${stem}.webp" x="0" y="0" width="640" height="680" preserveAspectRatio="xMidYMid slice"/></g>`).join('')}`;
  frameEl.prepend(svg);
  brushLayers=[...svg.querySelectorAll('.blayer')];
  brushPasses=bDefs.map((_,idx)=>[...svg.querySelectorAll(`#bmask-${idx} .bp`)].map(g=>[...g.querySelectorAll('.bs')]));
}
const sheetsSec=$('#proceso'), count=$('#count'), prog=$('#prog');
const wide=()=>innerWidth>760&&!reduce;
let shStart=0, shEnd=0, shW=760;
const sizeSheets=()=>{
  if(!sheetsSec)return;
  if(wide()&&sheetEls.length){
    track.style.setProperty('--cart-h','auto');
    const maxCart=Math.max(140,...sheetEls.map(el=>Math.ceil(el.querySelector('.cart')?.getBoundingClientRect().height||0)));
    track.style.setProperty('--cart-h',maxCart+'px');
    const first=sheetEls[0], last=sheetEls[sheetEls.length-1];
    shW=first.offsetWidth||760;
    shStart=Math.round(innerWidth*.58-first.offsetLeft);
    shEnd=Math.round(innerWidth/2-(last.offsetLeft+last.offsetWidth/2));
    sheetsSec.style.height=((shStart-shEnd)*.58+innerHeight)+'px';
  }else{
    if(track)track.style.removeProperty('--cart-h');
    sheetsSec.style.height='auto';
  }
};
const voicesSec=$('#voices'), vtrack=$('#vtrack');
const vslides=vtrack?[...vtrack.querySelectorAll('.vslide')]:[], vdots=voicesSec?[...voicesSec.querySelectorAll('.vdots button')]:[];
if(voicesSec&&vdots.length){
  vdots.forEach((d,i)=>d.addEventListener('click',()=>{
    if(!wide())return;
    const top=voicesSec.getBoundingClientRect().top+scrollY;
    const targetP=i===0?.06:.94;
    scrollTo({top:top+targetP*(voicesSec.offsetHeight-innerHeight),behavior:'smooth'});
  }));
}
const vsec=$('#marcas'), vtr=$('#vtr'), tech=$('#tech'), tds=$$('#tech .td');
tds.forEach(p=>{p.style.strokeDasharray=p.getAttribute('stroke-dasharray')?'':'1';if(!p.getAttribute('stroke-dasharray'))p.style.strokeDashoffset='1'});
const vScene=()=>{
  if(!vsec||!vtr)return;
  const vh=innerHeight,r=vsec.getBoundingClientRect();const p=clamp((vh-r.top)/(r.height+vh));vtr.style.transform=`translate3d(${-p*45}%,0,0)`;
  if(tech){const t=tech.getBoundingClientRect(), q=reduce?1:clamp((vh*.95-t.top)/(t.height*.85));tds.forEach((d,i)=>{if(!d.getAttribute('stroke-dasharray'))d.style.strokeDashoffset=String(1-clamp(q*1.6-i*.025))})}
};
let muesScene=null;
let ticking=false;
const scene=()=>{
  ticking=false;
  const y=scrollY, vh=innerHeight;
  if(nav)nav.classList.toggle('solid',hero?y>hero.offsetHeight-90:true);
  if(prog)prog.style.transform=`scaleX(${clamp(y/Math.max(1,document.documentElement.scrollHeight-vh))})`;
  if(travel&&brushLayers.length&&!reduce){
    const r=travel.getBoundingClientRect(), p=clamp(-r.top/Math.max(1,r.height-vh));
    const ks=[1,clamp(p*3.15),clamp(p*3.15-1.05),clamp(p*3.15-2.1)];
    for(let i=1;i<brushLayers.length;i++){
      const k=ks[i], passes=brushPasses[i], n=passes.length;
      brushLayers[i].setAttribute('opacity',k>0.002?'1':'0');
      passes.forEach((ribbons,pi)=>{
        // Strictly sequential: one single brush pass paints at a time (0->0.25, 0.25->0.50, 0.50->0.75, 0.75->1.00)
        const pk=clamp(k*n-pi);
        const off=String(1-pk);
        ribbons.forEach(st=>{st.style.strokeDashoffset=off});
      });
    }
    for(let i=0;i<brushLayers.length-1;i++){
      const nextK=ks[i+1];
      const baseOp=i===0?1:(ks[i]>0.002?1:0);
      const fadeOut=1-clamp((nextK-0.86)/0.14);
      brushLayers[i].setAttribute('opacity',String(baseOp*fadeOut));
    }
    const phase=Math.min(3,Math.floor(clamp(p*3.15+.0001,0,3.99)));
    if(tbn)tbn.textContent=`${phase+1} / 4`;
    if(tbt)tbt.textContent=phases[phase];
    beats.forEach((b,i)=>{b.classList.toggle('on',phase===i+1);b.classList.toggle('done',phase>i+1)});
    if(closing)closing.classList.toggle('on',p>.84);
  }
  if(sheetsSec&&track&&sheetEls.length){
    const setSheet=(idx,shown)=>{sheetEls.forEach((el,i)=>el.classList.toggle('on',i===idx));const c=shown>=0?shown:0;if(count)count.textContent=`${sheets[c][4]||c+1} / ${sheets.length}`};
    if(wide()){
      const r=sheetsSec.getBoundingClientRect(), p=clamp(-r.top/(r.height-vh));
      const q=clamp((p-.03)/.94);
      const tx=shStart+(shEnd-shStart)*q;
      track.style.transform=`translate3d(${tx}px,0,0)`;
      const vc=innerWidth/2;
      let best=0, dist=1e9;
      sheetEls.forEach((el,i)=>{const cx=el.offsetLeft+el.offsetWidth/2+tx, d=Math.abs(cx-vc);if(d<dist){dist=d;best=i}});
      setSheet(dist<=shW*.48?best:-1, best);
    }else{
      const target=vh*.38, band=Math.max(70,Math.min(vh*.15,110));
      let best=0, dist=1e9;
      sheetEls.forEach((el,i)=>{const b=el.getBoundingClientRect(), d=Math.abs(b.top+b.height/2-target);if(d<dist){dist=d;best=i}});
      setSheet(dist<=band?best:-1, best);
    }
  }
  if(voicesSec&&vtrack&&vslides.length>1){
    if(wide()){
      const r=voicesSec.getBoundingClientRect(), p=clamp(-r.top/Math.max(1,r.height-vh));
      const q=clamp((p-.14)/.72);
      const maxX=(vslides.length-1)*innerWidth;
      vtrack.style.transform=`translate3d(${-q*maxX}px,0,0)`;
      const idx=Math.round(q*(vslides.length-1));
      vslides.forEach((s,i)=>s.classList.toggle('on',i===idx));
      vdots.forEach((d,i)=>d.setAttribute('aria-selected',i===idx?'true':'false'));
    }else{
      vtrack.style.transform='';
      vslides.forEach(s=>s.classList.add('on'));
    }
  }
  if(muesScene)muesScene();
  vScene();
};
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(scene)}},{passive:true});
addEventListener('resize',()=>{sizeSheets();scene()});
sizeSheets();scene();
document.fonts?.ready.then(()=>{sizeSheets();scene()});

// ---------- reveals ----------
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target)}}),{threshold:.25,rootMargin:'0px 0px -60px 0px'});
$$('.rv,.sheet,.split,#plan').forEach(el=>io.observe(el));

// ---------- split: expand on hover / focus ----------
const halves=$$('.half');
const act=h=>halves.forEach(x=>x.classList.toggle('act',x===h));
halves.forEach(h=>{h.addEventListener('pointerenter',()=>act(h));h.addEventListener('focus',()=>act(h))});

// ---------- muestrario / catálogo ----------
const chips=$('#chips'), card=$('#mcard');
const isVallone=chips&&chips.dataset.source==='vallone';
const items=isVallone?(typeof valloneCats!=='undefined'?valloneCats:null):(typeof mats!=='undefined'?mats:null);
if(chips&&card&&items){
  const muesSec=chips.closest('.mues');
  const muesStick=muesSec?muesSec.querySelector('.mues-stick'):null;
  const bgHost=muesStick||muesSec;
  const valScroll=()=>isVallone&&muesSec&&muesStick&&innerWidth>960&&innerHeight>540&&!reduce;
  const bg=n=>`image-set(url(${root}img/${n}.avif) type('image/avif'),url(${root}img/${n}.webp) type('image/webp'),url(${root}img/${n}.jpg) type('image/jpeg'))`;
  const chipThumb=(m,i)=>{
    if(m[0])return `<i style="background-image:url(${root}img/${m[0]}.jpg);background-image:${bg(m[0])}"></i>`;
    return `<i class="ph-cat" aria-hidden="true">${String(i+1).padStart(2,'0')}</i>`;
  };
  let bgLayers=[];
  if(bgHost){
    const bgWrap=document.createElement('div');
    bgWrap.className='mues-bg';bgWrap.setAttribute('aria-hidden','true');
    bgWrap.innerHTML=items.map((m,i)=>m[0]?`<div class="mues-bg-img${!i?' on':''}" style="background-image:url(${root}img/${m[0]}.jpg);background-image:${bg(m[0])}"></div>`:`<div class="mues-bg-img${!i?' on':''}"></div>`).join('');
    bgHost.prepend(bgWrap);
    bgLayers=[...bgWrap.querySelectorAll('.mues-bg-img')];
  }
  const dlIco=`<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M8 2.5v8M4.5 7.5L8 11l3.5-3.5M2.5 13.5h11"/></svg>`;
  const matHtml=(m,i)=>`<div class="info swap"><h3>${m[1]}</h3><p>${m[2]}</p><dl>${m[3].map(r=>`<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join('')}</dl>${m[4]&&m[4].length?`<div class="cat-dls">${m[4].map(d=>`<button type="button" class="dl-btn" data-dl-title="${d[0]}" data-dl-file="${d[1]||''}" data-dl-cat="${m[1]}">${dlIco}<span>${d[0]}</span></button>`).join('')}</div>`:''}</div>`;
  chips.innerHTML=items.map((m,i)=>`<button class="chip" type="button" data-i="${i}" aria-pressed="${!i}">${chipThumb(m,i)}<span>${m[1]}</span></button>`).join('');
  let curMat=-1;
  const showMat=(i,force)=>{
    if(!force&&i===curMat)return;
    curMat=i;
    card.innerHTML=matHtml(items[i],i);
    const cp=$('#cat-prev');if(cp)cp.classList.remove('on');
    $$('#chips .chip').forEach(c=>c.setAttribute('aria-pressed',c.dataset.i==i));
    bgLayers.forEach((el,idx)=>el.classList.toggle('on',idx===i));
    if(valScroll()){
      const maxS=chips.scrollHeight-chips.clientHeight;
      if(maxS>2){
        const actChip=chips.querySelector(`.chip[data-i="${i}"]`);
        const t=i===0?0:i===items.length-1?maxS:actChip?Math.min(maxS,Math.max(0,actChip.offsetTop-(chips.clientHeight-actChip.offsetHeight)/2)):0;
        chips.scrollTo({top:t,behavior:'smooth'});
      }
    }
  };
  const lockCard=()=>{
    const active=curMat<0?0:curMat;
    card.style.minHeight='';
    let maxH=0;
    items.forEach((m,i)=>{card.innerHTML=matHtml(m,i);const h=Math.ceil(card.getBoundingClientRect().height);if(h>maxH)maxH=h});
    card.style.minHeight=maxH+'px';
    showMat(active,true);
  };
  if(isVallone&&muesSec&&muesStick){
    muesScene=()=>{
      if(!valScroll())return;
      const r=muesSec.getBoundingClientRect(), span=Math.max(1,r.height-innerHeight);
      const p=clamp(-r.top/span);
      const idx=Math.min(items.length-1,Math.floor(p*items.length));
      showMat(idx);
    };
  }
  const goToCat=idx=>{
    if(valScroll()){
      const top=muesSec.getBoundingClientRect().top+scrollY;
      const targetP=(idx+.5)/items.length;
      showMat(idx);
      scrollTo({top:top+targetP*Math.max(1,muesSec.offsetHeight-innerHeight),behavior:'smooth'});
    }else{
      showMat(idx);
    }
  };
  chips.addEventListener('click',e=>{const c=e.target.closest('.chip');if(c)goToCat(+c.dataset.i)});
  if(!isVallone){
    chips.addEventListener('pointerover',e=>{const c=e.target.closest('.chip');if(c&&e.pointerType!=='touch')showMat(+c.dataset.i)});
    chips.addEventListener('focusin',e=>{const c=e.target.closest('.chip');if(c)showMat(+c.dataset.i)});
  }
  lockCard();
  if(muesScene)muesScene();
  addEventListener('resize',lockCard);
  document.fonts?.ready.then(lockCard);
  if(isVallone){
    const catPrevMap={
      'VALLONE_LOOKBOOK_EN.pdf':'cat_general',
      'KATALOG-ATELIER-WEB.pdf':'cat_atelier',
      'VALLONE-LOOKBOOK-COMO.pdf':'cat_como',
      'VALLONE_LOOKBOOK_MAREA_EN.pdf':'cat_marea',
      'VALLONE_LOOKBOOK_NOYA.pdf':'cat_noya',
      'VALLONE_LOOKBOOK_WC.pdf':'cat_wc',
      'VALLONE_APUA_LOOKBOOK_EN.pdf':'cat_apua',
      'VALLONE_LOOKBOOK_MASSWASCHTISCHE.pdf':'cat_mwt',
      'VALLONE_LOOKBOOK_LITHO.pdf':'cat_litho',
      'VALLONE_LOOKBOOK_AURE.pdf':'cat_aure',
      'VALLONE_LOOBOOK_EXALT.pdf':'cat_exalt',
      'VALLONE_LOOKBOOK_LAX.pdf':'cat_lax',
      'VALLONE_LOOKBOOK_TREMEZZO.pdf':'cat_tremezzo',
      'VALLONE_LOOKBOOK_RIALE.pdf':'cat_riale'
    };
    const mBrand=muesSec?muesSec.querySelector('.mues-brand'):null;
    let catPrev=null, catPrevImg=null;
    if(mBrand){
      catPrev=document.createElement('figure');
      catPrev.className='cat-prev';catPrev.id='cat-prev';catPrev.setAttribute('aria-hidden','true');
      catPrev.innerHTML='<div class="cat-prev-img"></div>';
      mBrand.appendChild(catPrev);
      catPrevImg=catPrev.querySelector('.cat-prev-img');
      const showPrev=btn=>{
        const stem=catPrevMap[btn.dataset.dlFile];
        if(!stem)return;
        catPrevImg.style.backgroundImage=`url(${root}img/${stem}.jpg?v=2)`;
        catPrevImg.style.backgroundImage=`image-set(url(${root}img/${stem}.avif?v=2) type('image/avif'),url(${root}img/${stem}.webp?v=2) type('image/webp'),url(${root}img/${stem}.jpg?v=2) type('image/jpeg'))`;
        catPrev.classList.add('on');
      };
      const hidePrev=()=>catPrev.classList.remove('on');
      card.addEventListener('pointerover',e=>{const b=e.target.closest('.dl-btn');if(b&&e.pointerType!=='touch')showPrev(b)});
      card.addEventListener('pointerout',e=>{const b=e.target.closest('.dl-btn');if(b&&(!e.relatedTarget||!e.relatedTarget.closest('.dl-btn')))hidePrev()});
      card.addEventListener('focusin',e=>{const b=e.target.closest('.dl-btn');if(b)showPrev(b)});
      card.addEventListener('focusout',e=>{const b=e.target.closest('.dl-btn');if(b&&(!e.relatedTarget||!e.relatedTarget.closest('.dl-btn')))hidePrev()});
    }
    const cdlg=document.createElement('dialog');
    cdlg.className='faq-modal cat-modal';cdlg.id='cat-modal';cdlg.setAttribute('aria-labelledby','cat-m-title');cdlg.setAttribute('data-lenis-prevent','');
    cdlg.innerHTML=`<div class="faq-head"><h2 id="cat-m-title">${U.dlTitle}</h2><button type="button" class="faq-close" aria-label="${U.close}"><svg width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13"/></svg></button></div><div class="cat-body"><p class="cat-sub">${U.dlLead}: <b id="cat-m-name"></b></p><form class="cat-form" id="cat-form" novalidate><div class="cat-fld"><label for="cm-name">${U.dlName}</label><input id="cm-name" name="name" autocomplete="name" placeholder="${U.dlNamePh}" required></div><div class="cat-fld"><label for="cm-co">${U.dlCo}</label><input id="cm-co" name="company" autocomplete="organization" placeholder="${U.dlCoPh}"></div><div class="cat-fld"><label for="cm-mail">${U.dlMail}</label><input id="cm-mail" name="email" type="email" autocomplete="email" placeholder="${U.dlMailPh}" required></div><div class="cat-act"><p class="cat-note" id="cm-note" role="status"></p><button type="submit" class="btn wine">${U.dlBtn}</button></div></form></div>`;
    document.body.appendChild(cdlg);
    let activeDl={title:'',file:'',cat:''};
    const cmName=$('#cat-m-name'), cmNote=$('#cm-note'), cmForm=$('#cat-form'), cmBtn=cmForm.querySelector('button[type="submit"]');
    cdlg.querySelector('.faq-close').addEventListener('click',()=>cdlg.close());
    cdlg.addEventListener('click',e=>{if(e.target===cdlg)cdlg.close()});
    card.addEventListener('click',e=>{
      const b=e.target.closest('.dl-btn');if(!b)return;
      if(catPrev)catPrev.classList.remove('on');
      activeDl={title:b.dataset.dlTitle,file:b.dataset.dlFile,cat:b.dataset.dlCat};
      cmName.textContent=`VALLONE · ${activeDl.title}`;
      cmNote.textContent='';cmNote.classList.remove('err');
      if(!cdlg.open)cdlg.showModal();
    });
    cmForm.addEventListener('submit',async e=>{
      e.preventDefault();
      const name=cmForm.name.value.trim(), company=cmForm.company.value.trim(), email=cmForm.email.value.trim();
      if(!name||!email||!cmForm.email.checkValidity()){cmNote.textContent=U.dlErr;cmNote.classList.add('err');return}
      cmNote.classList.remove('err');cmNote.textContent=U.dlSending;cmBtn.disabled=true;
      try{
        const res=await fetch('/api/contact',{
          method:'POST',
          headers:{'Content-Type':'application/json'},
          body:JSON.stringify({name,company,email,role:'Catálogo VALLONE',message:`Descarga / solicitud de catálogo VALLONE: ${activeDl.title} (${activeDl.cat})${activeDl.file?' ['+activeDl.file+']':''}`,privacy:true})
        });
        const data=await res.json().catch(()=>({}));
        if(!res.ok||!data.ok)throw new Error(data.error||U.sendErr);
        let ready=false;
        const pdfUrl=activeDl.file?`${root}docs/vallone/${activeDl.file}`:'';
        if(pdfUrl){
          try{const h=await fetch(pdfUrl,{method:'HEAD'});if(h.ok)ready=true}catch(_){}
        }
        if(ready){
          const a=document.createElement('a');a.href=pdfUrl;a.download=activeDl.file;a.target='_blank';document.body.appendChild(a);a.click();a.remove();
          cmNote.innerHTML=`${U.dlReady} <a href="${pdfUrl}" download="${activeDl.file}" target="_blank" rel="noopener">${U.dlAgain}</a>`;
        }else{
          cmNote.textContent=U.dlQueued;
        }
      }catch(err){
        cmNote.textContent=err.message||U.sendErr;cmNote.classList.add('err');
      }finally{
        cmBtn.disabled=false;
      }
    });
  }
}

// ---------- guía ----------
const checksEl=$('#checks');
if(checksEl&&typeof checks!=='undefined'){
  checksEl.innerHTML=checks.map((c,i)=>`<li><label><input type="checkbox" data-i="${i}"><span style="margin:0"><b>${c[0]}</b><span>${c[1]}</span></span></label></li>`).join('');
  checksEl.addEventListener('change',()=>{
    const sc=$('#score'), sb=$('#sbar'), sm=$('#smsg');
    if(sc&&sb&&sm&&typeof msgs!=='undefined'){
      const n=$$('#checks input:checked').length;
      sc.innerHTML=`${n}<small> / ${checks.length}</small>`;
      sb.style.width=(n/checks.length*100)+'%';
      sm.textContent=msgs[n===0?0:n<3?1:n<5?2:n<7?3:4];
    }
  });
  const guiaGo=$('#guia-go');
  if(guiaGo){
    guiaGo.addEventListener('click',()=>{
      const picked=$$('#checks input:checked').map(el=>checks[+el.dataset.i]?.[0]).filter(Boolean);
      try{
        if(picked.length)sessionStorage.setItem('202a_topics',JSON.stringify(picked));
        else sessionStorage.removeItem('202a_topics');
      }catch(_){}
    });
  }
}

// ---------- film ----------
const film=$('#film'), fbox=$('#fbox'), fvid=$('#fvid'), fpp=$('#fpp'), fico=$('#fico'), chap=$$('#chap li');
if(film&&fbox&&fvid){
  const cuts=[...chap].map(li=>+li.dataset.t);
  let userPaused=false;
  if(fpp)fpp.addEventListener('click',()=>{if(fvid.paused){fvid.play();userPaused=false}else{fvid.pause();userPaused=true}});
  fvid.addEventListener('play',()=>{if(fico)fico.setAttribute('d','M4 2h3v12H4zM9 2h3v12H9z');if(fpp)fpp.setAttribute('aria-label',U.pauseVideo)});
  fvid.addEventListener('pause',()=>{if(fico)fico.setAttribute('d','M4 2l10 6-10 6z');if(fpp)fpp.setAttribute('aria-label',U.playVideo)});
  fvid.addEventListener('timeupdate',()=>{const t=fvid.currentTime;let k=0;cuts.forEach((c,i)=>{if(t>=c)k=i});chap.forEach((li,i)=>li.classList.toggle('on',i===k))});
  new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!userPaused&&!reduce)fvid.play().catch(()=>{});else if(!e.isIntersecting)fvid.pause()}),{threshold:.25}).observe(fbox);
  const filmScene=()=>{if(innerWidth<=760||reduce)return;const r=film.getBoundingClientRect(),p=clamp(-r.top/(r.height-innerHeight)/.75);fbox.style.transform=`scale(${.62+.38*p})`;fbox.style.borderRadius=`${28*(1-p)}px`};
  addEventListener('scroll',()=>requestAnimationFrame(filmScene),{passive:true});filmScene();
}
const vbg=$('#vbg');
if(vbg&&vsec&&!reduce){vbg.defaultPlaybackRate=.6;vbg.playbackRate=.6;vbg.addEventListener('loadedmetadata',()=>{vbg.playbackRate=.6});new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){vbg.playbackRate=.6;vbg.play().catch(()=>{})}else vbg.pause()}),{rootMargin:'300px 0px'}).observe(vsec)}

// ---------- cursor ----------
const cur=$('#cur'), curt=$('#curt');
if(cur&&matchMedia('(hover:hover) and (pointer:fine)').matches&&!reduce){
  let x=-100,y=-100,cx=-100,cy=-100;
  addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;const t=e.target.closest('[data-cur]');cur.classList.toggle('big',!!t);if(t&&curt)curt.textContent=t.dataset.cur;cur.classList.toggle('dark',!!e.target.closest('.hero,.subhero,.mues,.contact,.guia,.vall,.voices,footer,.figs'))});
  const loop=()=>{cx+=(x-cx)*.2;cy+=(y-cy)*.2;cur.style.transform=`translate3d(${cx}px,${cy}px,0)`;requestAnimationFrame(loop)};loop();
} else if(cur)cur.remove();

// ---------- smooth scroll ----------
if(window.Lenis&&!reduce&&matchMedia('(pointer:fine)').matches){
  const lenis=new Lenis({lerp:.09,smoothWheel:true});
  const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf);
  $$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');if(id.length>1&&$(id)){e.preventDefault();lenis.scrollTo(id,{offset:-70})}}));
}

// ---------- form ----------
const form=$('#form');
if(form){
  const seg=$$('.seg button'), col=$('#f-col'), co=$('#f-co'), msg=$('#f-msg');
  const setP=p=>{seg.forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===p));const hp=$('#f-perfil');if(hp)hp.value=p;
    if(p==='marca'){col.textContent=U.brandLabel;co.placeholder=U.brandPh;msg.placeholder=U.brandMsgPh}
    else{col.textContent=U.proLabel;co.placeholder=U.proPh;msg.placeholder=U.proMsgPh}};
  seg.forEach(b=>b.addEventListener('click',()=>setP(b.dataset.p)));
  $$('[data-perfil]').forEach(a=>a.addEventListener('click',()=>setP(a.dataset.perfil)));
  if(form.dataset.defaultPerfil)setP(form.dataset.defaultPerfil);
  try{
    const saved=sessionStorage.getItem('202a_topics');
    if(saved&&msg&&!msg.value.trim()){
      const list=JSON.parse(saved);
      if(Array.isArray(list)&&list.length){
        const prefix=current==='en'?'Topics to review:\n':current==='pt'?'Temas a rever:\n':'Temas para revisar:\n';
        msg.value=prefix+list.map(t=>`· ${t}`).join('\n');
      }
      sessionStorage.removeItem('202a_topics');
    }
  }catch(_){}
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    const f=e.target, note=$('#note'), st=$('#stamp'), btn=f.querySelector('button[type="submit"]');
    const name=f.name.value.trim(), company=f.company.value.trim(), email=f.email.value.trim(), message=f.msg.value.trim();
    const perfil=($('#f-perfil')?.value||'marca');
    if(!name||!email||!f.email.checkValidity()||!message){
      note.textContent=U.errFields;
      note.classList.add('err');st.classList.remove('on');return;
    }
    note.classList.remove('err');
    note.textContent=U.sending;
    if(btn){btn.disabled=true;btn.textContent=U.sendingBtn}
    try{
      const res=await fetch('/api/contact',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({name,company,email,role:perfil==='marca'?U.roleBrand:U.rolePro,message,privacy:true})
      });
      const data=await res.json().catch(()=>({}));
      if(!res.ok||!data.ok)throw new Error(data.error||U.sendErr);
      note.textContent=U.sentOk;
      st.classList.remove('on');void st.offsetWidth;st.classList.add('on');
      f.reset();
      setP(perfil);
    }catch(err){
      note.textContent=err.message||U.sendErr;
      note.classList.add('err');
      st.classList.remove('on');
    }finally{
      if(btn){btn.disabled=false;btn.textContent=U.sendBtn}
    }
  });
}
}
