const B=document.body,still=matchMedia('(prefers-reduced-motion:reduce)').matches,$=(s,r=document)=>[...r.querySelectorAll(s)],full=$('.full')[0],rail=$('.rail')[0],arts=$('.game');
let homeY=0,openId=null;history.scrollRestoration='manual';const jump=y=>scrollTo({top:y,behavior:'instant'});
const io=new IntersectionObserver(es=>{for(const e of es)!still&&e.isIntersecting?e.target.play().catch(()=>{}):e.target.pause()},{threshold:.2});$('.game video').forEach(v=>io.observe(v));
function pick(id){for(const e of $('[data-g]')){const y=e.dataset.g===id;e.classList.toggle('on',y);const v=e.querySelector('video');if(v)y&&!still?v.play().catch(()=>{}):v.pause()}}
$('.list a').forEach(a=>a.onmouseenter=a.onfocus=()=>{if(!openId)pick(a.dataset.g)});
function tab(m,k){const bs=$('.tabs button',m);if(!bs.some(b=>b.dataset.t===k))k=bs[0].dataset.t;for(const b of bs){const y=b.dataset.t===k;b.setAttribute('aria-selected',y);b.tabIndex=y?0:-1}for(const p of $('.panel',m))p.classList.toggle('on',p.dataset.t===k)}
const tabsTop=m=>m.querySelector('.sys').getBoundingClientRect().bottom+scrollY;
function route(){const [id,k]=location.hash.slice(1).split('/'),m=arts.find(a=>a.id==='v-'+id);
 if(m){if(openId===id)return tab(m,k);if(!openId)homeY=scrollY;openId=id;for(const a of arts)a.hidden=a!==m;tab(m,k);pick(id);B.classList.add('open');jump(k?tabsTop(m):0);document.title=m.dataset.n+' | 김예찬'}
 else{const was=openId;openId=null;B.classList.remove('open');if(was){jump(id?0:homeY);setTimeout(()=>{if(!openId)for(const a of arts)a.hidden=true},still?0:0);document.title='게임 기획자 김예찬'}if(id)document.getElementById(id)?.scrollIntoView()}
 full.inert=!!openId;rail.inert=!openId;$('.cap').forEach(c=>c.inert=!!openId)}
arts.forEach(m=>{const bs=$('.tabs button',m),go=b=>{tab(m,b.dataset.t);history.replaceState(null,'','#'+m.id.slice(2)+'/'+b.dataset.t);if(scrollY>tabsTop(m))jump(tabsTop(m))};bs.forEach((b,i)=>{b.onclick=()=>go(b);b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const n=bs[(i+d+bs.length)%bs.length];n.focus();go(n)}}})});
$('.st2').filter(s=>s.children.length>2).forEach(s=>{const w=document.createElement('div');w.className='stw';s.before(w);w.append(s);
 const [p,n]=[['prev','이전 스틸컷','←',-1],['nxt','다음 스틸컷','→',1]].map(([c,l,t,d])=>{const b=document.createElement('button');b.type='button';b.className=c;b.ariaLabel=l;b.textContent=t;b.onclick=()=>s.scrollBy({left:d*(s.firstElementChild.offsetWidth+24)});w.append(b);return b});
 const sync=()=>{p.ariaDisabled=s.scrollLeft<2;n.ariaDisabled=s.scrollLeft>s.scrollWidth-s.clientWidth-2};s.onscroll=sync;new ResizeObserver(sync).observe(s)});
addEventListener('hashchange',route);pick('pawntom');route();
