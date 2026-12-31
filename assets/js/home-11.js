
/* Expertise: the stack leans gently toward the mouse */
(() => {
  const view = document.querySelector('.stk-view'), world = document.querySelector('.stk-world');
  if (!view || !matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
  view.addEventListener('pointermove', e => {
    const b = view.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
    world.style.transform = 'translate(-50%,-50%) rotateX(' + (58 - y * 6) + 'deg) rotateZ(' + (-45 + x * 9) + 'deg)';
  });
  view.addEventListener('pointerleave', () => { world.style.transform = ''; });
})();
