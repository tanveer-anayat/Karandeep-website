(()=>{
 const links=[...document.querySelectorAll('[data-service]')], panels=[...document.querySelectorAll('.ke-panel')];
 if(links.length){
  const calm=matchMedia('(prefers-reduced-motion: reduce)'), nav=document.querySelector('.ke-service-nav');
  let current='', frame=0;
  const mark=id=>{if(id===current)return;current=id;links.forEach(a=>{const on=a.dataset.service===id;a.setAttribute('aria-current',String(on));if(on&&nav.scrollWidth>nav.clientWidth)nav.scrollTo({left:a.offsetLeft-(nav.clientWidth-a.offsetWidth)/2,behavior:calm.matches?'auto':'smooth'});});};
  const spy=()=>{frame=0;const line=innerHeight*.4;let id=panels[0].id;panels.forEach(p=>{if(p.getBoundingClientRect().top<=line)id=p.id});mark(id);};
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(spy)};
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});spy();
  links.forEach(a=>a.addEventListener('click',ev=>{ev.preventDefault();document.getElementById(a.dataset.service).scrollIntoView({behavior:calm.matches?'auto':'smooth',block:'start'});history.replaceState(null,'','#'+a.dataset.service);}));
  if('IntersectionObserver' in window&&!calm.matches){
   const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-entering');io.unobserve(e.target)}}),{threshold:.08});
   panels.forEach(p=>{if(p.getBoundingClientRect().top>innerHeight)io.observe(p)});
  }
 }
 document.querySelectorAll('.ke-project-image img').forEach(img=>{const fail=()=>{img.hidden=true};img.addEventListener('error',fail);if(img.complete&&!img.naturalWidth)fail();});
 const input=document.getElementById('faq-search');if(!input)return;
 const buttons=[...document.querySelectorAll('[data-filter]')], groups=[...document.querySelectorAll('[data-group]')], status=document.getElementById('faq-results'), reset=document.getElementById('faq-reset'), empty=document.getElementById('faq-empty');let filter='all';
 const update=()=>{const terms=input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);let total=0;groups.forEach(g=>{let visible=0;g.querySelectorAll('details').forEach(d=>{const match=(filter==='all'||g.dataset.group===filter)&&terms.every(t=>d.textContent.toLowerCase().includes(t));d.hidden=!match;if(!match)d.open=false;else visible++});g.hidden=!visible;total+=visible;});buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===filter)));status.textContent=total+' question'+(total===1?'':'s');empty.hidden=total!==0;reset.hidden=filter==='all'&&!terms.length;};
 const clear=()=>{filter='all';input.value='';update();input.focus()};buttons.forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;update()}));input.addEventListener('input',update);reset.addEventListener('click',clear);document.getElementById('faq-empty-reset').addEventListener('click',clear);update();
})();
