const B=document.body,$=(s,r=document)=>[...r.querySelectorAll(s)],full=$('.full')[0],rail=$('.rail')[0],arts=$('.game');
let homeY=0,openId=null;history.scrollRestoration='manual';const jump=y=>scrollTo({top:y,behavior:'instant'});
// 영상은 GIF처럼 늘 자동 재생한다. 브라우저가 막으면(저전력 모드 등) 재생 버튼을 띄우고, 화면 어디든 처음 누를 때 모두 재생한다
const seen=new Set();
function cover(v){if(v.nextElementSibling?.className==='pl')return;const b=document.createElement('button');b.type='button';b.className='pl';b.ariaLabel='영상 재생';b.style.aspectRatio=v.clientWidth+'/'+v.clientHeight;v.after(b)}
function play(v){v.play().then(()=>{if(v.nextElementSibling?.className==='pl')v.nextElementSibling.remove()}).catch(e=>{if(e.name==='NotAllowedError')cover(v)})}
for(const k of ['click','touchend','keydown'])addEventListener(k,()=>{if($('.pl')[0]){seen.forEach(play);$('.m.on video').forEach(play)}});
const io=new IntersectionObserver(es=>{for(const e of es)e.isIntersecting?(seen.add(e.target),play(e.target)):(seen.delete(e.target),e.target.pause())},{threshold:.2});$('.game video').forEach(v=>io.observe(v));
function pick(id){for(const e of $('[data-g]')){const y=e.dataset.g===id;e.classList.toggle('on',y);const v=e.querySelector('video');if(v)y?play(v):v.pause()}}
$('.list a').forEach(a=>a.onmouseenter=a.onfocus=()=>{if(!openId)pick(a.dataset.g)});
function tab(m,k){const bs=$('.tabs button',m);if(!bs.some(b=>b.dataset.t===k))k=bs[0].dataset.t;for(const b of bs){const y=b.dataset.t===k;b.setAttribute('aria-selected',y);b.tabIndex=y?0:-1}for(const p of $('.panel',m))p.classList.toggle('on',p.dataset.t===k)}
const tabsTop=m=>m.querySelector('.sys').getBoundingClientRect().bottom+scrollY;
function route(){const [id,k]=location.hash.slice(1).split('/'),m=arts.find(a=>a.id==='v-'+id);
 if(m){if(openId===id)return tab(m,k);if(!openId)homeY=scrollY;openId=id;for(const a of arts)a.hidden=a!==m;tab(m,k);pick(id);B.classList.add('open');jump(k?tabsTop(m):0);document.title=m.dataset.n+' | 김예찬'}
 else{const was=openId;openId=null;B.classList.remove('open');if(was){jump(id?0:homeY);setTimeout(()=>{if(!openId)for(const a of arts)a.hidden=true},0);document.title='게임 기획자 김예찬'}if(id)document.getElementById(id)?.scrollIntoView()}
 full.inert=!!openId;rail.inert=!openId;$('.cap').forEach(c=>c.inert=!!openId)}
arts.forEach(m=>{const bs=$('.tabs button',m),go=b=>{tab(m,b.dataset.t);history.replaceState(null,'','#'+m.id.slice(2)+'/'+b.dataset.t);if(scrollY>tabsTop(m))jump(tabsTop(m))};bs.forEach((b,i)=>{b.onclick=()=>go(b);b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const n=bs[(i+d+bs.length)%bs.length];n.focus();go(n)}}})});
$('.gal').forEach(g=>{const bs=$('.gb button',g),ps=$('.gp',g);bs.forEach((b,i)=>b.onclick=()=>{bs.forEach((x,j)=>x.setAttribute('aria-pressed',j===i));ps.forEach((x,j)=>x.classList.toggle('on',j===i))})});
$('.st2').filter(s=>s.children.length>2).forEach(s=>{const w=document.createElement('div');w.className='stw';s.before(w);w.append(s);
 const [p,n]=[['prev','이전 스틸컷','←',-1],['nxt','다음 스틸컷','→',1]].map(([c,l,t,d])=>{const b=document.createElement('button');b.type='button';b.className=c;b.ariaLabel=l;b.textContent=t;b.onclick=()=>s.scrollBy({left:d*(s.firstElementChild.offsetWidth+24)});w.append(b);return b});
 const sync=()=>{p.ariaDisabled=s.scrollLeft<2;n.ariaDisabled=s.scrollLeft>s.scrollWidth-s.clientWidth-2};s.onscroll=sync;new ResizeObserver(sync).observe(s)});
// 음악 듣기: 한 번에 하나만. 던전 단계끼리는 재생 위치를 이어받아 겹이 쌓이는 것처럼 들린다
const au=new Audio();au.loop=true;let on=null;const stop=()=>{au.pause();on?.setAttribute('aria-pressed',false);on=null};
$('.pb').forEach(b=>b.onclick=()=>{if(on===b)return stop();const at=on&&on.parentElement===b.parentElement&&'sync' in b.parentElement.dataset?au.currentTime:0;stop();on=b;b.setAttribute('aria-pressed',true);au.src=b.dataset.a;au.currentTime=at;au.play().catch(stop)});
$('.tabs button').forEach(b=>b.addEventListener('click',stop));addEventListener('hashchange',stop);
addEventListener('hashchange',route);pick('pawntom');route();
