
(() => {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const items = document.querySelectorAll('.rx-list li, .rx-acc details, .rx-cols aside');
  const io = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    io.unobserve(entry.target);
    entry.target.classList.add('in');
    setTimeout(() => { entry.target.classList.remove('rx-reveal', 'in'); }, 1300);
  }), { threshold: 0.1 });
  items.forEach(el => {
    el.style.setProperty('--d', ([...el.parentNode.children].indexOf(el) % 7) * 60 + 'ms');
    el.classList.add('rx-reveal');
    io.observe(el);
  });
})();
