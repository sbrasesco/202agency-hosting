/* 202 Agency · comportamiento de la página (animaciones, scroll, plano, test, formulario).
   Para cambiar textos no hace falta tocar este archivo: usa js/contenido.js e index.html. */

{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));

// ---------- content ----------
const sheetPic=(base,cls,alt,bnFile)=>{
  if(bnFile){
    const file=cls==='sk'?bnFile:base;
    const stem=file.replace(/\.[^.]+$/,'');
    return `<picture><source type="image/webp" srcset="img/${stem}.webp"><img class="${cls}" src="img/${file}" alt="${alt}" loading="lazy" decoding="async" width="1200" height="797"></picture>`;
  }
  if(base.startsWith('lam')){
    const n=cls==='sk'?base+'_s':base;
    return `<picture><source type="image/avif" srcset="img/${n}-640.avif 640w,img/${n}-768.avif 768w" sizes="(max-width:760px) 90vw,760px"><source type="image/webp" srcset="img/${n}-640.webp 640w,img/${n}-768.webp 768w" sizes="(max-width:760px) 90vw,760px"><img class="${cls}" src="img/${n}.jpg" alt="${alt}" loading="lazy" decoding="async" width="1024" height="768"></picture>`;
  }
  const n=cls==='sk'?base+'_sketch':base;
  return `<picture><source type="image/avif" srcset="img/${n}.avif"><source type="image/webp" srcset="img/${n}.webp"><img class="${cls}" src="img/${n}.jpg" alt="${alt}" loading="lazy" decoding="async" width="1024" height="768"></picture>`;
};
$('#track').innerHTML=sheets.map((s,i)=>{const code=s[4]||String(i+1), img=s[5]||`lam${i+1}`, bn=s[6]||'';return `<article class="sheet"><div class="ph"><span class="tag">Etapa ${code} de ${sheets.length}</span>${sheetPic(img,'sk','',bn)}${sheetPic(img,'ok',s[3],bn)}</div><div class="cart"><div><h3>${s[0]}</h3><p>${s[1]}</p></div><div class="no">Etapa<b>${code}</b>de ${sheets.length}</div></div></article>`}).join('');
const sheetEls=$$('#track .sheet');

const roomsEl=$('#rooms'), rcard=$('#rcard'), rms=$$('.plan .rm');
roomsEl.innerHTML=rooms.map((r,i)=>`<button type="button" data-r="${i}" aria-pressed="${!i}">${String(i+1).padStart(2,'0')} · ${r[0]}</button>`).join('');
const showRoom=i=>{const r=rooms[i];rcard.innerHTML=`<div class="hd"><span>Estancia ${String(i+1).padStart(2,'0')} de 06</span><span>202A · Planta general</span></div><div class="bd swap"><div class="num">${String(i+1).padStart(2,'0')}</div><h3>${r[0]} · ${r[1]}</h3><p>${r[2]}</p><dl>${r[3].map(x=>`<dt>${x[0]}</dt><dd>${x[1]}</dd>`).join('')}</dl></div><div class="ft"><span>Fundación<b class="tbd">[año]</b></span><span>Sede<b class="tbd">[ciudad]</b></span><span>Ámbito<b>ES · PT</b></span></div>`;
  rms.forEach(x=>x.classList.toggle('on',x.dataset.r==i));$$('#rooms button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.r==i))};
roomsEl.addEventListener('click',e=>{const b=e.target.closest('button');if(b)showRoom(+b.dataset.r)});
rms.forEach(x=>{x.addEventListener('click',()=>showRoom(+x.dataset.r));x.addEventListener('pointerenter',()=>showRoom(+x.dataset.r))});
showRoom(0);

$('#opts').innerHTML=opts.map((o,i)=>`<div class="opt${i?'':' open'} rv"><button type="button" aria-expanded="${!i}" aria-controls="op${i}"><span class="k">${o[0]}</span><h3>${o[1]}</h3><span class="tag">${o[2]} · duración orientativa</span><span class="pm"><svg viewBox="0 0 14 14" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M7 1V13M1 7H13"/></svg></span></button><div class="body" id="op${i}"><div><div class="inner"><span></span><div><h4>Incluye</h4><ul>${o[3].map(x=>`<li>${x}</li>`).join('')}</ul></div><div><h4>Entregable</h4><p>${o[4]}</p></div><a class="btn wine cta" href="#contacto" data-perfil="marca">Empezar por aquí</a></div></div></div></div>`).join('');

$('#qa').innerHTML=qs.map((q,i)=>`<details${i?'':' open'}><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join('');

// ---------- hero behaviours (unchanged) ----------
const nav=$('#nav'), hero=$('#hero');
if(!reduce&&matchMedia('(hover:hover)').matches){
  setTimeout(()=>{
    hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();hero.style.setProperty('--mx',(e.clientX-r.left+r.width*.04)+'px');hero.style.setProperty('--my',(e.clientY-r.top+r.height*.04)+'px');hero.classList.add('lens')});
    hero.addEventListener('pointerleave',()=>hero.classList.remove('lens'));
  },3200);
} else {const h=$('.hint');if(h)h.style.display='none'}
const burger=$('#burger'), links=$('#links');
burger.addEventListener('click',()=>{const o=links.classList.toggle('open');burger.setAttribute('aria-expanded',o);nav.classList.add('solid')});
links.addEventListener('click',e=>{if(e.target.closest('a')){links.classList.remove('open');burger.setAttribute('aria-expanded','false')}});

// ---------- selector de idioma (mismo comportamiento que la web actual) ----------
const flags={
  en:`<svg viewBox='0 0 60 40' width='100%' height='100%'><rect width='60' height='40' fill='#012169'/><path d='M0 0l60 40M60 0L0 40' stroke='#fff' stroke-width='8'/><path d='M0 0l60 40M60 0L0 40' stroke='#c8102e' stroke-width='4'/><path d='M30 0v40M0 20h60' stroke='#fff' stroke-width='13'/><path d='M30 0v40M0 20h60' stroke='#c8102e' stroke-width='8'/></svg>`,
  es:`<svg viewBox='0 0 3 2' width='100%' height='100%'><rect width='3' height='2' fill='#c60b1e'/><rect y='0.5' width='3' height='1' fill='#ffc400'/></svg>`,
  pt:`<svg viewBox='0 0 3 2' width='100%' height='100%'><rect width='3' height='2' fill='#da291c'/><rect width='1.2' height='2' fill='#046a38'/><circle cx='1.2' cy='1' r='0.42' fill='#ffe900' stroke='#046a38' stroke-width='0.08'/></svg>`
};
const base=location.pathname.startsWith('/v2/')?'/v2/':'/';
const langs=[
  {code:'es',name:'Español',href:base},
  {code:'en',name:'English',href:'/en/'},
  {code:'pt',name:'Português',href:'/pt/'}
];
const current=location.pathname.startsWith('/en/')?'en':location.pathname.startsWith('/pt/')?'pt':'es';
const closeLangs=()=>$$('[data-lang] .lang-menu').forEach(m=>{m.hidden=true;m.previousElementSibling.setAttribute('aria-expanded','false')});
$$('[data-lang]').forEach(slot=>{
  const cur=langs.find(l=>l.code===current);
  slot.innerHTML=`<button class="lang-btn" type="button" aria-label="Seleccionar idioma: ${cur.name}" aria-haspopup="menu" aria-expanded="false" title="${cur.name}"><span class="flag" aria-hidden="true">${flags[cur.code]}</span></button><div class="lang-menu" role="menu" hidden>${langs.map(l=>`<a role="menuitem" href="${l.href}"${l.code===current?' aria-current="true"':''}><span class="flag" aria-hidden="true">${flags[l.code]}</span><span>${l.name}</span></a>`).join('')}</div>`;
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
const travel=$('#travel'), beats=$$('#beats li'), pics=$$('.frame .pic'), closing=$('#closing'), tbn=$('#tbn'), tbt=$('#tbt');
const phases=['Boceto','Plano','Showroom','Obra'];
const sheetsSec=$('#proceso'), track=$('#track'), count=$('#count'), prog=$('#prog');
const wide=()=>innerWidth>760&&!reduce;
let shStart=0, shEnd=0, shW=760;
const sizeSheets=()=>{
  if(wide()&&sheetEls.length){
    const first=sheetEls[0], last=sheetEls[sheetEls.length-1];
    shW=first.offsetWidth||760;
    shStart=Math.round(innerWidth*.58-first.offsetLeft);
    shEnd=Math.round(innerWidth/2-(last.offsetLeft+last.offsetWidth/2));
    sheetsSec.style.height=((shStart-shEnd)*.58+innerHeight)+'px';
  }else{
    sheetsSec.style.height='auto';
  }
};
const vsec=$('#marcas'), vtr=$('#vtr'), tech=$('#tech'), tds=$$('#tech .td');
tds.forEach(p=>{p.style.strokeDasharray=p.getAttribute('stroke-dasharray')?'':'1';if(!p.getAttribute('stroke-dasharray'))p.style.strokeDashoffset='1'});
const vScene=()=>{const vh=innerHeight,r=vsec.getBoundingClientRect();const p=clamp((vh-r.top)/(r.height+vh));vtr.style.transform=`translate3d(${-p*45}%,0,0)`;
  if(tech){const t=tech.getBoundingClientRect(), q=reduce?1:clamp((vh*.95-t.top)/(t.height*.85));tds.forEach((d,i)=>{if(!d.getAttribute('stroke-dasharray'))d.style.strokeDashoffset=String(1-clamp(q*1.6-i*.025))})}};
let ticking=false;
const scene=()=>{
  ticking=false;
  const y=scrollY, vh=innerHeight;
  nav.classList.toggle('solid',y>hero.offsetHeight-90);
  prog.style.transform=`scaleX(${clamp(y/(document.documentElement.scrollHeight-vh))})`;
  if(!reduce){
    // travelling: 4 images, 3 beats
    const r=travel.getBoundingClientRect(), p=clamp(-r.top/(r.height-vh));
    pics.forEach((el,i)=>{if(!i)return;const k=clamp(p*3.4-(i-1)*1.05);el.style.clipPath=`inset(${(1-k)*100}% 0 0 0)`});
    const phase=Math.min(3,Math.floor(clamp(p*3.4+.0001,0,3.99)));
    tbn.textContent=`${phase+1} / 4`; tbt.textContent=phases[phase];
    beats.forEach((b,i)=>{b.classList.toggle('on',phase===i+1||(phase===3&&i===2&&p<.97));b.classList.toggle('done',phase>i+1||p>=.97)});
    closing.classList.toggle('on',p>.9);
  }
  const setSheet=(idx,shown)=>{sheetEls.forEach((el,i)=>el.classList.toggle('on',i===idx));const c=shown>=0?shown:0;count.textContent=`${sheets[c][4]||c+1} / ${sheets.length}`};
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
    let best=0, dist=1e9;
    sheetEls.forEach((el,i)=>{const b=el.getBoundingClientRect(), d=Math.abs(b.top+b.height/2-vh*.45);if(d<dist){dist=d;best=i}});
    setSheet(best, best);
  }
  vScene();
};
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(scene)}},{passive:true});
addEventListener('resize',()=>{sizeSheets();scene()});
sizeSheets();scene();

// ---------- reveals ----------
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target)}}),{threshold:.25,rootMargin:'0px 0px -60px 0px'});
$$('.rv,.sheet,.split,#plan').forEach(el=>io.observe(el));

// ---------- split: expand on hover / focus ----------
const halves=$$('.half');
const act=h=>halves.forEach(x=>x.classList.toggle('act',x===h));
halves.forEach(h=>{h.addEventListener('pointerenter',()=>act(h));h.addEventListener('focus',()=>act(h))});

// ---------- consulting accordion ----------
$('#opts').addEventListener('click',e=>{
  const b=e.target.closest('.opt button'); if(!b)return;
  const o=b.parentElement, open=!o.classList.contains('open');
  $$('.opt').forEach(x=>{x.classList.remove('open');x.querySelector('button').setAttribute('aria-expanded','false')});
  if(open){o.classList.add('open');b.setAttribute('aria-expanded','true')}
});


// ---------- muestrario ----------
const chips=$('#chips'), card=$('#mcard');
const bg=n=>`image-set(url(img/${n}.avif) type('image/avif'),url(img/${n}.webp) type('image/webp'),url(img/${n}.jpg) type('image/jpeg'))`;
const matHtml=(m,i)=>`<div class="big swap" style="background-image:url(img/${m[0]}.jpg);background-image:${bg(m[0])}" data-n="Muestra ${i+1} / ${mats.length}"></div><div class="info swap"><h3>${m[1]}</h3><p>${m[2]}</p><dl>${m[3].map(r=>`<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join('')}</dl></div>`;
chips.innerHTML=mats.map((m,i)=>`<button class="chip" type="button" data-i="${i}" aria-pressed="${!i}"><i style="background-image:url(img/${m[0]}.jpg);background-image:${bg(m[0])}"></i>${m[1]}</button>`).join('');
const showMat=i=>{card.innerHTML=matHtml(mats[i],i);$$('#chips .chip').forEach(c=>c.setAttribute('aria-pressed',c.dataset.i==i))};
chips.addEventListener('click',e=>{const c=e.target.closest('.chip');if(c)showMat(+c.dataset.i)});
chips.addEventListener('pointerover',e=>{const c=e.target.closest('.chip');if(c&&e.pointerType!=='touch')showMat(+c.dataset.i)});
chips.addEventListener('focusin',e=>{const c=e.target.closest('.chip');if(c)showMat(+c.dataset.i)});
showMat(0);

// ---------- muestrario en sección VALLONE (abre al pasar el cursor) ----------
const vchips=$('#vchips'), vright=$('#vright'), vcard=$('#vcard');
if(vchips&&vright&&vcard){
  vchips.innerHTML=mats.map((m,i)=>`<button class="chip" type="button" data-i="${i}" aria-pressed="false"><i style="background-image:url(img/${m[0]}.jpg);background-image:${bg(m[0])}"></i>${m[1]}</button>`).join('');
  let vTimer=null, vActive=-1;
  const openV=i=>{
    clearTimeout(vTimer);
    if(vActive!==i){
      vActive=i;
      vcard.innerHTML=`<article class="card"><button class="vclose" type="button" aria-label="Cerrar detalle">×</button>${matHtml(mats[i],i)}</article>`;
      $$('#vchips .chip').forEach(c=>{const on=+c.dataset.i===i;c.classList.toggle('on',on);c.setAttribute('aria-pressed',on)});
    }
    vright.classList.add('open');
  };
  const closeV=()=>{
    clearTimeout(vTimer);
    vright.classList.remove('open');
    vActive=-1;
    $$('#vchips .chip').forEach(c=>{c.classList.remove('on');c.setAttribute('aria-pressed','false')});
  };
  const scheduleClose=()=>{clearTimeout(vTimer);vTimer=setTimeout(closeV,160)};
  vchips.addEventListener('pointerover',e=>{const c=e.target.closest('.chip');if(c&&e.pointerType!=='touch')openV(+c.dataset.i)});
  vchips.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch')scheduleClose()});
  vcard.addEventListener('pointerenter',()=>{clearTimeout(vTimer)});
  vcard.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch')scheduleClose()});
  vchips.addEventListener('focusin',e=>{const c=e.target.closest('.chip');if(c)openV(+c.dataset.i)});
  vchips.addEventListener('click',e=>{const c=e.target.closest('.chip');if(!c)return;const idx=+c.dataset.i;if(vActive===idx&&vright.classList.contains('open'))closeV();else openV(idx)});
  vcard.addEventListener('click',e=>{if(e.target.closest('.vclose'))closeV()});
}

// ---------- guía ----------
$('#checks').innerHTML=checks.map((c,i)=>`<li><label><input type="checkbox" data-i="${i}"><span style="margin:0"><b>${c[0]}</b><span>${c[1]}</span></span></label></li>`).join('');
$('#checks').addEventListener('change',()=>{const n=$$('#checks input:checked').length;$('#score').innerHTML=`${n}<small> / 7</small>`;$('#sbar').style.width=(n/7*100)+'%';$('#smsg').textContent=msgs[n===0?0:n<3?1:n<5?2:n<7?3:4]});

// ---------- film ----------
const film=$('#film'), fbox=$('#fbox'), fvid=$('#fvid'), fpp=$('#fpp'), fico=$('#fico'), chap=$$('#chap li');
const cuts=[...chap].map(li=>+li.dataset.t);
let userPaused=false;
fpp.addEventListener('click',()=>{if(fvid.paused){fvid.play();userPaused=false}else{fvid.pause();userPaused=true}});
fvid.addEventListener('play',()=>{fico.setAttribute('d','M4 2h3v12H4zM9 2h3v12H9z');fpp.setAttribute('aria-label','Pausar vídeo')});
fvid.addEventListener('pause',()=>{fico.setAttribute('d','M4 2l10 6-10 6z');fpp.setAttribute('aria-label','Reproducir vídeo')});
fvid.addEventListener('timeupdate',()=>{const t=fvid.currentTime;let k=0;cuts.forEach((c,i)=>{if(t>=c)k=i});chap.forEach((li,i)=>li.classList.toggle('on',i===k))});
new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!userPaused&&!reduce)fvid.play().catch(()=>{});else if(!e.isIntersecting)fvid.pause()}),{threshold:.25}).observe(fbox);
const vbg=$('#vbg');
if(vbg&&!reduce){vbg.defaultPlaybackRate=.6;vbg.playbackRate=.6;vbg.addEventListener('loadedmetadata',()=>{vbg.playbackRate=.6});new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){vbg.playbackRate=.6;vbg.play().catch(()=>{})}else vbg.pause()}),{rootMargin:'300px 0px'}).observe(vsec)}
const filmScene=()=>{if(innerWidth<=760||reduce)return;const r=film.getBoundingClientRect(),p=clamp(-r.top/(r.height-innerHeight)/.75);fbox.style.transform=`scale(${.62+.38*p})`;fbox.style.borderRadius=`${28*(1-p)}px`};
addEventListener('scroll',()=>requestAnimationFrame(filmScene),{passive:true});filmScene();

// ---------- cursor ----------
const cur=$('#cur'), curt=$('#curt');
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!reduce){
  let x=-100,y=-100,cx=-100,cy=-100;
  addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;const t=e.target.closest('[data-cur]');cur.classList.toggle('big',!!t);if(t)curt.textContent=t.dataset.cur;cur.classList.toggle('dark',!!e.target.closest('.hero,.contact,.guia,.vall,footer,.figs'))});
  const loop=()=>{cx+=(x-cx)*.2;cy+=(y-cy)*.2;cur.style.transform=`translate3d(${cx}px,${cy}px,0)`;requestAnimationFrame(loop)};loop();
} else cur.remove();

// ---------- smooth scroll ----------
if(window.Lenis&&!reduce&&matchMedia('(pointer:fine)').matches){
  const lenis=new Lenis({lerp:.09,smoothWheel:true});
  const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf);
  $$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');if(id.length>1&&$(id)){e.preventDefault();lenis.scrollTo(id,{offset:-70})}}));
}

// ---------- form ----------
const seg=$$('.seg button'), col=$('#f-col'), co=$('#f-co'), msg=$('#f-msg');
const setP=p=>{seg.forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===p));const hp=$('#f-perfil');if(hp)hp.value=p;
  if(p==='marca'){col.textContent='Marca';co.placeholder='Nombre de la marca';msg.placeholder='Qué vendéis y qué buscáis en España y Portugal'}
  else{col.textContent='Estudio';co.placeholder='Estudio o empresa';msg.placeholder='Qué marca te interesa y para qué proyecto'}};
seg.forEach(b=>b.addEventListener('click',()=>setP(b.dataset.p)));
$$('[data-perfil]').forEach(a=>a.addEventListener('click',()=>setP(a.dataset.perfil)));
$('#form').addEventListener('submit',e=>{
  e.preventDefault();
  const f=e.target, note=$('#note'), st=$('#stamp');
  if(!f.name.value.trim()||!f.email.value.trim()||!f.email.checkValidity()){note.textContent='Falta tu nombre o el email no es válido. Revísalos y vuelve a enviar.';note.classList.add('err');st.classList.remove('on');return}
  note.classList.remove('err');
  // Formulario conectado (por ejemplo, Netlify Forms o Formspree): se envía de verdad.
  if(f.dataset.netlify==='true'||f.getAttribute('action')){f.submit();return}
  note.textContent='Prototipo: no se ha enviado nada. Conecta el formulario siguiendo la GUIA_EDICION.';
  st.classList.remove('on');void st.offsetWidth;st.classList.add('on');
});
}
