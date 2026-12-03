(()=>{
const R=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const body=document.body;
requestAnimationFrame(()=>setTimeout(()=>body.classList.add('loaded'),60));
/* split headings */
$$('.split').forEach(el=>{const walk=n=>[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){f.append(' ');return}const o=document.createElement('span');o.className='wd';const i=document.createElement('span');i.textContent=t;o.append(i);f.append(o)});c.replaceWith(f)}else if(c.nodeType===1&&c.tagName!=='BR')walk(c)});walk(el);el.querySelectorAll('.wd>span').forEach((s,i)=>s.style.transitionDelay=Math.min(i*45,900)+'ms')});
/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.05});
$$('.rv,.mask,.split').forEach(el=>io.observe(el));
if(R)$$('.rv,.mask,.split').forEach(el=>el.classList.add('in'));
/* header hide on scroll */
const hdr=$('.hdr');let ly=scrollY;
addEventListener('scroll',()=>{const y=scrollY;if(y>ly+4&&y>300&&!body.classList.contains('menu-open')){hdr.classList.add('hide');body.classList.add('hdr-hidden')}else if(y<ly-4){hdr.classList.remove('hide');body.classList.remove('hdr-hidden')}ly=y},{passive:true});
/* mobile menu */
const bg=$('.burger');if(bg)bg.addEventListener('click',()=>{const o=!body.classList.contains('menu-open');body.classList.toggle('menu-open',o);bg.setAttribute('aria-expanded',o)});
addEventListener('keydown',e=>{if(e.key==='Escape'){body.classList.remove('menu-open')}});
/* faq smooth */
$$('.faq details').forEach(d=>{const s=d.querySelector('summary'),a=d.querySelector('.ans');s.addEventListener('click',e=>{if(R)return;e.preventDefault();if(d.open){a.animate([{height:a.offsetHeight+'px'},{height:'0px'}],{duration:450,easing:'cubic-bezier(.22,1,.36,1)'}).onfinish=()=>d.open=false}else{d.open=true;const h=a.offsetHeight;a.animate([{height:'0px'},{height:h+'px'}],{duration:550,easing:'cubic-bezier(.22,1,.36,1)'})}})});
/* tabs */
$$('.tabs').forEach(t=>{const bs=[...t.querySelectorAll('.tl button')],ps=[...t.querySelectorAll('.tp')];bs.forEach((b,i)=>b.addEventListener('click',()=>{bs.forEach((x,j)=>x.setAttribute('aria-selected',i===j));ps.forEach((p,j)=>p.classList.toggle('on',i===j))}))});
/* before/after */
$$('.ba input').forEach(r=>{const set=()=>r.parentElement.style.setProperty('--x',r.value+'%');r.addEventListener('input',set);set()});
/* toc active */
const toc=$$('.toc a');if(toc.length){const map=toc.map(a=>[a,document.getElementById(a.getAttribute('href').slice(1))]).filter(x=>x[1]);const tio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){toc.forEach(a=>a.classList.remove('on'));const m=map.find(x=>x[1]===e.target);if(m){m[0].classList.add('on');const w=m[0].parentElement;if(w&&w.scrollWidth>w.clientWidth){w.scrollTo({left:m[0].offsetLeft-w.offsetLeft-(w.clientWidth-m[0].offsetWidth)/2,behavior:'smooth'})}}}}),{rootMargin:'-40% 0px -55% 0px'});map.forEach(x=>tio.observe(x[1]))}
/* hero parallax */
const hm=$('.phero .media img'),hb=$('.phero.img-hero .bgi img');
if(!R&&(hm||hb))addEventListener('scroll',()=>{const y=scrollY;if(y<innerHeight){if(hm)hm.style.transform=`translate3d(0,${y*.08}px,0) scale(1)`;if(hb)hb.style.transform=`translate3d(0,${y*.3}px,0)`}},{passive:true});
/* A-Z filter */
const fi=$('#azFilter');if(fi)fi.addEventListener('input',()=>{const q=fi.value.trim().toLowerCase();$$('.az .grp').forEach(g=>{let n=0;g.querySelectorAll('a').forEach(a=>{const ok=!q||a.textContent.toLowerCase().includes(q);a.style.display=ok?'':'none';if(ok)n++});g.style.display=n?'':'none'})});
/* footer wordmark fit */
const wm=$('.wordmark');const fit=()=>{if(!wm)return;if(innerWidth<=820){wm.style.fontSize='';return}wm.style.fontSize='100px';wm.style.fontSize=Math.min(220,100*wm.parentElement.clientWidth/wm.offsetWidth*.98)+'px'};fit();addEventListener('resize',fit);document.fonts&&document.fonts.ready.then(fit);
/* newsletter */
$$('form.nl').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();f.querySelector('button').textContent='Thank you'}));
})();
