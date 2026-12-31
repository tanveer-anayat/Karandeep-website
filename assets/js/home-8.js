
(()=>{
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const el=(t,c)=>{const e=document.createElement(t);if(c)e.className=c;return e};
function cycle(box,pauseOn,buttons,render){
 let cur=0,hover=false,seen=false;
 const sync=()=>box.classList.toggle('off',hover||!seen);
 const show=i=>{cur=i;buttons.forEach((b,n)=>{b.className=n<i?'done':n===i?'on':'';b.setAttribute('aria-current',n===i)});render(i)};
 buttons.forEach((b,i)=>b.onclick=()=>show(i));
 box.addEventListener('animationend',e=>{if(e.animationName==='fill')show((cur+1)%buttons.length)});
 pauseOn.onpointerenter=()=>{hover=true;sync()};pauseOn.onpointerleave=()=>{hover=false;sync()};
 new IntersectionObserver(e=>{seen=e[0].isIntersecting;sync()},{threshold:.25}).observe(box);
 show(0);sync();return show;
}
const flow=document.querySelector('#process .flow'),items=[...flow.children],rail=el('div','rail');flow.after(rail);
const btns=items.map(li=>{const b=el('button');b.type='button';b.textContent=li.querySelector('h3').textContent;rail.append(b);return b});
const go=cycle(rail,flow,btns,i=>items.forEach((li,n)=>li.classList.toggle('on',n===i)));
items.forEach((li,i)=>{li.onpointerenter=li.onfocus=()=>go(i)});
const sv=document.getElementById('services'),arts=[...sv.querySelectorAll('article')];
sv.classList.add('anim');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');io.unobserve(e.target)}}),{threshold:.15});
arts.forEach(a=>{a.querySelectorAll('.expert-skill').forEach((l,i)=>l.style.setProperty('--i',i));io.observe(a)});
})();
