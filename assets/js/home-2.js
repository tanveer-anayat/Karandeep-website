
  (()=>{
    const box=document.querySelector('#contact .inquiry-shell');
    if(!('IntersectionObserver' in window)||!box.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const items=box.querySelectorAll('.inquiry-intro>*, #brief>.inquiry-field, #brief>.inquiry-services, #brief>.inquiry-actions');
    const io=new IntersectionObserver(entries=>{
      let n=0;
      entries.forEach(({isIntersecting,target})=>{
        if(!isIntersecting)return;
        io.unobserve(target);
        target.style.opacity='';
        target.animate([{opacity:0,transform:'translateY(-36px)'},{opacity:1,transform:'none'}],
          {duration:800,delay:n++*110,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'});
      });
    },{threshold:.2});
    items.forEach(el=>{
      if(el.getBoundingClientRect().top<innerHeight)return;
      el.style.opacity='0';io.observe(el);
      el.addEventListener('focusin',()=>{el.style.opacity=''});
    });
  })();
  