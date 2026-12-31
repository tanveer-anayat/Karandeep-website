(()=>{
 const links=[...document.querySelectorAll('[data-service]')], panels=[...document.querySelectorAll('.ke-panel')];
 if(links.length){
  const select=(id,animate=false)=>{if(!panels.some(p=>p.id===id))id=panels[0].id;panels.forEach(p=>{p.hidden=p.id!==id;p.classList.remove('is-entering');if(!p.hidden&&animate){void p.offsetWidth;p.classList.add('is-entering')}});links.forEach(a=>a.setAttribute('aria-current',String(a.dataset.service===id)));};
  select(location.hash.slice(1));links.forEach(a=>a.addEventListener('click',ev=>{ev.preventDefault();select(a.dataset.service,true);history.replaceState(null,'','#'+a.dataset.service);if(matchMedia('(max-width:640px)').matches)document.getElementById(a.dataset.service).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});}));addEventListener('hashchange',()=>select(location.hash.slice(1)));
 }
 document.querySelectorAll('.ke-project-image img').forEach(img=>{const fail=()=>{img.hidden=true};img.addEventListener('error',fail);if(img.complete&&!img.naturalWidth)fail();});
 const input=document.getElementById('faq-search');if(!input)return;
 const buttons=[...document.querySelectorAll('[data-filter]')], groups=[...document.querySelectorAll('[data-group]')], status=document.getElementById('faq-results'), reset=document.getElementById('faq-reset'), empty=document.getElementById('faq-empty');let filter='all';
 const update=()=>{const terms=input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);let total=0;groups.forEach(g=>{let visible=0;g.querySelectorAll('details').forEach(d=>{const match=(filter==='all'||g.dataset.group===filter)&&terms.every(t=>d.textContent.toLowerCase().includes(t));d.hidden=!match;if(!match)d.open=false;else visible++});g.hidden=!visible;total+=visible;});buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===filter)));status.textContent=total+' question'+(total===1?'':'s');empty.hidden=total!==0;reset.hidden=filter==='all'&&!terms.length;};
 const clear=()=>{filter='all';input.value='';update();input.focus()};buttons.forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;update()}));input.addEventListener('input',update);reset.addEventListener('click',clear);document.getElementById('faq-empty-reset').addEventListener('click',clear);update();
})();
