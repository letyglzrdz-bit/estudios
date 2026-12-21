'use strict';
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=(s)=>document.querySelector(s), $$=(s)=>[...document.querySelectorAll(s)];
const menu=$('.menu-toggle'), nav=$('#main-nav');menu.addEventListener('click',()=>{const is=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!is));menu.setAttribute('aria-label',is?'Abrir menú':'Cerrar menú');nav.classList.toggle('open',!is)});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));document.addEventListener('keydown',e=>{if(e.key==='Escape'){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}});
function swipe(el,fn){let sx=null,sy=null;el.addEventListener('touchstart',e=>{sx=e.changedTouches[0].clientX;sy=e.changedTouches[0].clientY},{passive:true});el.addEventListener('touchend',e=>{if(sx!==null){const x=e.changedTouches[0].clientX-sx,y=e.changedTouches[0].clientY-sy;if(Math.abs(x)>45&&Math.abs(x)>Math.abs(y))fn(x<0?1:-1);sx=sy=null}},{passive:true})}
let hi=0,heroPlay=!reduced;const heroImgs=$$('.hero-image');function heroShow(n){hi=(n+2)%2;heroImgs.forEach((im,i)=>{im.classList.toggle('active',hi===i);im.setAttribute('aria-hidden',String(hi!==i))});$('#hero-count').textContent=`${hi+1} / 2`};function heroSet(v){heroPlay=v;$('#hero-pause').textContent=v?'Ⅱ':'▷';$('#hero-pause').setAttribute('aria-label',v?'Pausar carrusel':'Reproducir carrusel')};$('#hero-prev').onclick=()=>{heroShow(hi-1);heroSet(false)};$('#hero-next').onclick=()=>{heroShow(hi+1);heroSet(false)};$('#hero-pause').onclick=()=>heroSet(!heroPlay);swipe($('.hero-visual'),d=>{heroShow(hi+d);heroSet(false)});heroSet(heroPlay);setInterval(()=>{if(heroPlay&&!document.hidden&&$('.hero').getBoundingClientRect().bottom>0)heroShow(hi+1)},5000);
let studies=[],active=0,kind='result',frameIndex=0,studyPlay=!reduced;const views=$$('[data-view]'),image=$('#study-image');
function setPlay(v){studyPlay=v;$('#study-pause').textContent=v?'Ⅱ':'▶';$('#study-pause').title=v?'Pausar carrusel':'Reproducir carrusel';$('#study-pause').setAttribute('aria-label',v?'Pausar carrusel de estudios':'Reproducir carrusel de estudios')}
function frames(x){return x.frames||[{kind:'result',src:x.result,label:'Ejemplo del estudio',credit:x.credit,source:x.source},{kind:'photo',src:x.photo,label:'En consulta',credit:x.realPhoto?x.photoCredit:'Escena ilustrativa generada',source:x.photoSource}]}
function show(i,k='result',n=null){
 if(!studies.length)return;
 active=(i+studies.length)%studies.length;
 const x=studies[active],list=frames(x);
 frameIndex=n===null?Math.max(0,list.findIndex(f=>f.kind===k)):Math.max(0,Math.min(n,list.length-1));
 const frame=list[frameIndex];kind=frame.kind;
 $('.view-tabs').hidden=new Set(list.map(f=>f.kind)).size<2;
 image.src=frame.src;image.alt=x.title+' · '+frame.label;
 $('#study-category').textContent=x.category;$('#study-title').textContent=x.title;
 $('#study-description').textContent=x.description;$('#study-aliases').textContent=(x.aliases||[]).join(' · ');
 const uses=$('#study-uses');uses.replaceChildren();(x.uses||[]).forEach(text=>{const li=document.createElement('li');li.textContent=text;uses.append(li)});
 $('#frame-label').textContent=x.frames?frame.label:'';$('#frame-label').hidden=!x.frames||list.length<2;
 $('#study-cta').href='https://api.whatsapp.com/send?phone=5215547125479&text='+encodeURIComponent('Hola, quiero información para agendar '+x.title+' en Enlace Visual.');
 views.forEach(b=>{const on=b.dataset.view===kind;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on))});
 $$('[data-study]').forEach(b=>b.classList.toggle('selected',Number(b.dataset.study)===active));
 const frameDescription=$('#substudy-description');frameDescription.textContent=frame.description||'';frameDescription.hidden=!frame.description;
 const sub=$('#substudies');sub.replaceChildren();sub.hidden=!x.frames||list.length<2;
 if(x.frames&&list.length>1)list.forEach((f,j)=>{if(f.kind!=='result')return;const b=document.createElement('button');b.type='button';b.textContent=f.label;b.classList.toggle('active',j===frameIndex);b.setAttribute('aria-pressed',String(j===frameIndex));b.title=f.description||f.label;b.onclick=()=>{show(active,'result',j);setPlay(false)};sub.append(b)});
}
function step(d){if(!studies.length)return;const n=frameIndex+d,list=frames(studies[active]);if(n<0){const prev=(active+studies.length-1)%studies.length;show(prev,'photo',frames(studies[prev]).length-1)}else if(n>=list.length)show(active+1);else show(active,kind,n)}
$('#study-prev').onclick=()=>{step(-1);setPlay(false)};$('#study-next').onclick=()=>{step(1);setPlay(false)};$('#study-pause').onclick=()=>setPlay(!studyPlay);views.forEach(b=>b.onclick=()=>{show(active,b.dataset.view);setPlay(false)});swipe($('.study-image-wrap'),d=>{step(d);setPlay(false)});
$$('[data-study]').forEach(b=>b.addEventListener('click',()=>{show(Number(b.dataset.study));setPlay(false);$('#explorador').scrollIntoView({behavior:reduced?'instant':'smooth',block:'start'})}));let categoryFilter='Todos';
const searchInput=$('#study-search');
const normalizeSearch=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
function filterStudies(){const query=normalizeSearch(searchInput.value),terms=query.split(/\s+/).filter(Boolean);let count=0;$$('[data-study]').forEach(card=>{const x=studies[Number(card.dataset.study)];const haystack=normalizeSearch(x?[x.title,x.category,...(x.aliases||[]),x.description,...(x.uses||[])].join(' '):card.textContent);const match=(categoryFilter==='Todos'||card.dataset.category===categoryFilter)&&terms.every(term=>haystack.includes(term));card.hidden=!match;if(match)count++});$('#clear-search').hidden=!query;$('#search-empty').hidden=count>0;$('#search-status').textContent=query||categoryFilter!=='Todos'?`${count} estudios encontrados`:'';}
searchInput.addEventListener('input',()=>{setPlay(false);filterStudies()});
$('#clear-search').onclick=()=>{searchInput.value='';filterStudies();searchInput.focus()};
$$('[data-filter]').forEach(b=>b.onclick=()=>{categoryFilter=b.dataset.filter;$$('[data-filter]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});filterStudies()});
const dialog=$('#image-dialog');$('.image-open').onclick=()=>{setPlay(false);dialog.querySelector('img').src=image.src;dialog.querySelector('img').alt=image.alt;dialog.querySelector('p').textContent=studies[active].title;dialog.showModal()};$('.dialog-close').onclick=()=>dialog.close();dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
setPlay(studyPlay);setInterval(()=>{const r=$('#explorador').getBoundingClientRect();if(studyPlay&&!document.hidden&&!dialog.open&&r.top<innerHeight&&r.bottom>100)step(1)},2500);
fetch('studies.json').then(r=>{if(!r.ok)throw new Error('No fue posible cargar los estudios');return r.json()}).then(data=>{studies=data;filterStudies();show(0);const sources=new Map();data.forEach(x=>{if(x.source)sources.set(x.source,x.credit);if(x.photoSource)sources.set(x.photoSource,x.photoCredit);if(x.clinicalSource)sources.set(x.clinicalSource,x.title+' · información clínica')});for(const [url,label] of sources){const li=document.createElement('li'),a=document.createElement('a');a.href=url;a.textContent=label;a.target='_blank';a.rel='noopener noreferrer';li.append(a);$('#image-sources').append(li)}}).catch(()=>{$('#study-description').textContent='Consulta las imágenes y disponibilidad de tu estudio por WhatsApp.';setPlay(false)});
