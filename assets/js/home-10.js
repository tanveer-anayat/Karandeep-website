
/* Expertise: hovering one side lights up the other */
(() => {
  const plates = document.querySelectorAll('.stk-plate'), items = document.querySelectorAll('.stk-item');
  plates.forEach((plate, k) => {
    const item = items[k], link = on => { plate.classList.toggle('hot', on); item.classList.toggle('hot', on); };
    [plate, item].forEach(el => { el.addEventListener('pointerenter', () => link(true)); el.addEventListener('pointerleave', () => link(false)); });
    item.querySelectorAll('li').forEach((li, i) => {
      const icon = plate.children[i];
      if (!icon) return;
      li.addEventListener('pointerenter', () => icon.classList.add('hot'));
      li.addEventListener('pointerleave', () => icon.classList.remove('hot'));
    });
  });
})();
