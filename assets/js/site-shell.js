/* Shared homepage navigation, footer clock, copy and reveal. */
(()=>{

const menu = document.querySelector('.menu');
const nav = document.getElementById('nav');
const setMenu = (open) => {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Close' : 'Menu';
};
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); }
});


document.addEventListener('pointerdown',e=>{if(nav.classList.contains('open')&&!e.target.closest('header.bar'))setMenu(false)});
matchMedia('(max-width:900px)').addEventListener('change',()=>setMenu(false));

})();
(function(){var d=new Date();document.getElementById("ft-year").textContent=d.getFullYear();var t=document.getElementById("ft-time");function u(){t.textContent=new Intl.DateTimeFormat("en-IN",{hour:"numeric",minute:"2-digit",timeZone:"Asia/Kolkata"}).format(new Date())+" IST"}u();setInterval(u,30000);var c=document.getElementById("ft-copy");c.onclick=function(){function done(m){c.textContent=m;setTimeout(function(){c.textContent="Copy email"},2000)}if(!navigator.clipboard)return done("Select the email to copy");navigator.clipboard.writeText("me@karandeeparora.com").then(function(){done("Email copied")},function(){done("Select the email to copy")})}})();
(function(){if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion: reduce)").matches)return;

var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("fa-in");io.unobserve(e.target)}})},{threshold:.15});
[[".ft-lead p","fa-rise",0],[".ft-mail","fa-mask",.1],[".ft-copy","fa-rise",.25],[".ft-lead .ft-cta","fa-pop",.35],[".ft-brand","fa-rise",0],[".ft-main h2","fa-wipe",.1],[".ft-main li","fa-rise",.2],[".ft-word","fa-mask",0],[".ft-legal","fa-rise",0]].forEach(function(r){document.querySelectorAll(".ft "+r[0]).forEach(function(el){var i=el.tagName==="LI"?[].indexOf.call(el.parentNode.children,el):0;el.style.setProperty("--fa",r[1]);el.style.setProperty("--d",(r[2]+i*.08)+"s");el.classList.add("fa");io.observe(el)})})})();

/* Footer reveal: a small circle rises from the bottom of the viewport and grows to full width, following the scroll. Plays once per page load. */
(() => {
  const ft = document.querySelector('footer.ft');
  if (!ft || !CSS.supports('clip-path', 'circle(10px at 50% 50%)') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const START = 40;      /* size of the little circle, px */
  const DISTANCE = 0.85; /* share of screen height to scroll before it is full */
  let frame = 0, best = 0, ro;
  ft.addEventListener('focusin',()=>{best=1;update()});
  const update = () => {
    frame = 0;
    const box = ft.getBoundingClientRect();
    const vh = document.documentElement.clientHeight;
    const seen = Math.max(0, Math.min(box.height, vh - box.top));
    best = Math.max(best, Math.min(1, seen / Math.min(box.height - 2, vh * DISTANCE)));
    const p = best;
    if (p >= 1) { /* fully open: stop for good */
      ft.style.clipPath = '';
      removeEventListener('scroll', schedule);
      removeEventListener('resize', schedule);
      ro?.disconnect();
      return;
    }
    const full = Math.hypot(box.width / 2, seen) + 2;
    const radius = START + (full - START) * p * p;
    ft.style.clipPath = `circle(${radius}px at 50% ${seen}px)`;
  };
  const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule, { passive: true });
  if ('ResizeObserver' in window) (ro = new ResizeObserver(schedule)).observe(document.body);
  update();
})();

;document.querySelector('.ft-top')?.addEventListener('click',e=>{e.preventDefault();window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});});
