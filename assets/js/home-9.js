
/* Expertise: layers of one product */
(() => {
  const source = document.querySelector('#services .expert-composition');
  if (!source) return;
  const all = [...source.querySelectorAll('article')];
  const layers = [1, 2, 0, 3, 4].map(i => all[i]).filter(Boolean);
  const root = document.createElement('div');
  root.className = 'stk';
  root.innerHTML = '<div class="stk-view" aria-hidden="true"><div class="stk-world"></div></div><div class="stk-list"></div>';
  const world = root.querySelector('.stk-world'), list = root.querySelector('.stk-list');
  let current = 0, timer = 0, steps = 0, stopped = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items = layers.map((g, k) => {
    const skills = [...g.querySelectorAll('.expert-skill')];
    const plate = document.createElement('div');
    plate.className = 'stk-plate';
    plate.innerHTML = skills.slice(0, 6).map(s => '<i><span>' + s.querySelector('.expert-icon').innerHTML + '</span></i>').join('');
    const item = document.createElement('div');
    item.className = 'stk-item';
    item.innerHTML = '<h3><button type="button">' + g.querySelector('h3').innerHTML + '</button></h3><div class="stk-body"><div><p>' + g.querySelector('p').innerHTML + '</p><ul>' + skills.map(s => '<li><i>' + s.querySelector('.expert-icon').innerHTML + '</i>' + s.querySelector('.expert-name').innerHTML + '</li>').join('') + '</ul></div></div>';
    world.append(plate);
    list.append(item);
    const pick = () => { stop(); show(k); };
    plate.onclick = pick;
    item.querySelector('button').onclick = pick;
    return { plate, item };
  });
  function show(n) {
    current = n;
    items.forEach(({ plate, item }, i) => {
      const gap = innerWidth > 900 ? 84 : 58;
      const z = (2 - i) * gap + (i < n ? 44 : i > n ? -30 : 0);
      plate.style.setProperty('--z', z + 'px');
      plate.classList.toggle('on', i === n);
      item.classList.toggle('on', i === n);
      item.querySelector('button').setAttribute('aria-expanded', i === n);
    });
  }
  function stop() { stopped = true; clearInterval(timer); }
  source.before(root);
  show(0);
  new IntersectionObserver(([e]) => {
    clearInterval(timer);
    if (!e.isIntersecting) return;
    root.classList.add('in');
    if (stopped) return;
    /* one guided pass through the layers, then it waits for the visitor */
    timer = setInterval(() => { if (root.matches(':hover')) return; show((current + 1) % items.length); if (++steps >= items.length) stop(); }, 4200);
  }, { threshold: .2 }).observe(root);
})();
