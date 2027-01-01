
(()=>{const $=i=>document.getElementById(i),body=$('b'),toc=$('toc'),links=toc?[...toc.querySelectorAll('a')]:[],hs=[...body.querySelectorAll('h2')],wide=matchMedia('(min-width:961px)');
const fit=()=>{if(toc)toc.open=wide.matches};fit();wide.addEventListener('change',fit);links.forEach(a=>a.addEventListener('click',()=>{if(!wide.matches)toc.open=false}));
const spy=()=>{const r=body.getBoundingClientRect();$('prog').style.transform=`scaleX(${Math.max(0,Math.min(1,(innerHeight-r.top)/r.height))})`;let c=0;hs.forEach((h,i)=>{if(h.getBoundingClientRect().top<140)c=i});links.forEach((a,i)=>a.classList.toggle('on',i===c))};addEventListener('scroll',spy,{passive:true});spy();
const put=async(b,t)=>{const old=b.textContent;try{await navigator.clipboard.writeText(t);b.textContent='Copied'}catch(e){b.textContent='Copy failed'}setTimeout(()=>b.textContent=old,1800)};
body.querySelectorAll('.copy').forEach(b=>b.onclick=()=>put(b,b.closest('figure').querySelector('code').textContent));
const s=$("share");if(s)s.onclick=()=>put(s.querySelector('span'),s.dataset.url)})();
