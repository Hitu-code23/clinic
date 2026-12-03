/* YouTube lightbox: plays clinic videos inside the site instead of opening YouTube */
(()=>{
const css=`.ytm{position:fixed;inset:0;z-index:1000;display:grid;place-items:center;padding:clamp(16px,4vw,60px);background:rgba(20,18,15,.86);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);opacity:0;transition:opacity .45s cubic-bezier(.22,1,.36,1)}
.ytm.on{opacity:1}
.ytm .ytb{position:relative;width:min(100%,1120px,calc((100vh - 120px)*16/9));aspect-ratio:16/9;background:#000;transform:scale(.96);transition:transform .6s cubic-bezier(.22,1,.36,1);box-shadow:0 40px 80px -30px rgba(0,0,0,.6)}
.ytm.on .ytb{transform:none}
.ytm.v .ytb{width:min(100%,calc((100vh - 120px)*9/16));aspect-ratio:9/16}
.ytm iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.ytm .ytx{position:absolute;top:-52px;right:0;width:42px;height:42px;border:1px solid rgba(248,245,239,.4);background:transparent;color:#F8F5EF;font:300 22px/1 Inter,system-ui,sans-serif;cursor:pointer;display:grid;place-items:center;transition:background .3s,color .3s}
.ytm .ytx:hover{background:#F8F5EF;color:#262521}
.ytm .ytl{position:absolute;left:0;bottom:-38px;font:500 10.5px/1 Inter,system-ui,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:rgba(248,245,239,.7)}
@media (max-width:600px){.ytm .ytx{top:-50px}}`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const idOf=h=>{const m=h.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/);return m?m[1]:null};
let box=null,last=null;
const close=()=>{if(!box)return;const b=box;box=null;b.classList.remove('on');document.documentElement.style.overflow='';setTimeout(()=>b.remove(),450);if(last)last.focus()};
const open=(id,label,vertical)=>{
  last=document.activeElement;
  box=document.createElement('div');box.className='ytm'+(vertical?' v':'');box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label',label||'Video');
  box.innerHTML=`<div class="ytb"><button class="ytx" aria-label="Close video">×</button><iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1" title="${(label||'Video').replace(/"/g,'&quot;')}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe><span class="ytl">${(label||'').replace(/</g,'&lt;')}</span></div>`;
  document.body.appendChild(box);document.documentElement.style.overflow='hidden';
  requestAnimationFrame(()=>box&&box.classList.add('on'));
  box.querySelector('.ytx').focus();
  box.addEventListener('click',e=>{if(e.target===box||e.target.closest('.ytx'))close()});
};
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href]');if(!a)return;
  const id=idOf(a.getAttribute('href'));if(!id)return;
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.button===1)return;
  e.preventDefault();e.stopPropagation();
  const who=a.querySelector('.who b');
  const label=(who&&who.textContent)||a.getAttribute('aria-label')||a.textContent.replace(/[▶\s]+/,' ').trim();
  open(id,label,/shorts\//.test(a.getAttribute('href')));
},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&box)close()});
})();
