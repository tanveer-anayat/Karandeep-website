const form = document.getElementById('brief');
const message = document.getElementById('message');
const inquiryCount = document.getElementById('inquiry-count');
const wa = document.getElementById('wa');
const mail = document.getElementById('mail');

function compose() {
  const needs = [...form.querySelectorAll('input[name="need"]:checked')].map((i) => i.value);
  const who = form.elements.who.value.trim();
  const about = form.elements.about.value.trim();
  const list = needs.length > 1 ? `${needs.slice(0, -1).join(', ')} and ${needs.at(-1)}` : needs[0];
  const text = [
    `Hi Karandeep, ${who ? `I'm ${who}. ` : ''}${list ? `I need ${list}.` : 'I would like to talk about a project.'}`,
    about,
  ].filter(Boolean).join('\n');
  message.textContent = text;
  const selectionLabel = needs.length === 1 ? '1 service selected' : `${needs.length} services selected`;
  if (inquiryCount.textContent !== selectionLabel) inquiryCount.textContent = selectionLabel;
  wa.href = `https://wa.me/918427168052?text=${encodeURIComponent(text)}`;
  mail.href = `mailto:me@karandeeparora.com?subject=${encodeURIComponent('Project enquiry')}&body=${encodeURIComponent(text)}`;
}
form.addEventListener('input', compose);
form.addEventListener('submit', (e) => e.preventDefault());
compose();

document.querySelectorAll('[data-pick]').forEach((link) => {
  link.addEventListener('click', () => {
    form.querySelector(`[data-key="${link.dataset.pick}"]`).checked = true;
    compose();
  });
});

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const contactReveal = new IntersectionObserver((entries) => {
    entries.forEach(({isIntersecting, target}) => {
      if (!isIntersecting) return;
      target.classList.add('inquiry-enter');
      contactReveal.unobserve(target);
    });
  }, {threshold: .12});
  document.querySelectorAll('#contact [data-inquiry-reveal]').forEach((element) => contactReveal.observe(element));

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.replace('pre', 'in');
      io.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.head, .statement, .rows, .quotes figure, .steps li, .timeline li').forEach((el) => {
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.classList.add('pre');
    io.observe(el);
  });
}

/* Selected Work: sticky scene switching, accessible navigation, progressive enhancement. */
(() => {
  const section = document.querySelector('#work');
  if (!section) return;
  const layout = section.querySelector('.motion-layout');
  const stack = section.querySelector('.stack');
  const projects = [...section.querySelectorAll('.project')];
  if (!layout || !stack || !projects.length) return;
  const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = matchMedia('(min-width: 900px)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const stage = document.createElement('div');
  stage.className = 'motion-stage';
  const canvas = document.createElement('div');
  canvas.className = 'motion-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  const controls = document.createElement('div');
  controls.className = 'motion-controls';
  controls.setAttribute('aria-label', 'Project preview navigation');
  const progress = document.createElement('div');
  progress.className = 'motion-progress';
  const arrows = document.createElement('div');
  arrows.className = 'motion-arrows';
  const createArrow = (label, content) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'motion-arrow';
    button.setAttribute('aria-label', label);
    button.textContent = content;
    return button;
  };
  const previous = createArrow('Previous project', '←');
  const next = createArrow('Next project', '→');
  arrows.append(previous, next);
  controls.append(progress, arrows);
  stage.append(canvas, controls);
  const slides = [], buttons = [];
  let current = 0;
  let frame = 0;
  let pausedUntil = 0;
  let resumeTimer;
  const motionProperties = ['--light-x', '--light-y', '--ornament-x', '--ornament-y', '--shot-x', '--shot-y','--shot-rx','--shot-ry'];
  const resetMotion = () => motionProperties.forEach(name => canvas.style.removeProperty(name));
  projects.forEach((project, index) => {
    const original = project.querySelector('.shot');
    if (!original) return;
    const title = project.querySelector('h3').textContent.trim();
    const slide = document.createElement('div');
    slide.className = 'motion-slide';
    const clone = original.cloneNode(true);
    clone.className = 'shot motion-shot';
    clone.querySelectorAll('img').forEach(img => {
      img.loading = 'eager';
      img.alt = '';
    });
    slide.append(clone);
    canvas.append(slide);
    slides.push(slide);
    const button = document.createElement('button');
    button.type = 'button';
    button.title = 'View ' + title;
    button.setAttribute('aria-label', 'View ' + title);
    button.addEventListener('click', () => choose(index));
    progress.append(button);
    buttons.push(button);
  });
  if (slides.length !== projects.length) return;
  const activate = (index) => {
    index = Math.min(projects.length - 1, Math.max(0, index));
    if (current !== index) slides[current]?.classList.add('is-leaving');
    current = index;
    slides.forEach((slide, i) => {
      slide.classList.toggle('is-visible', i === index);
      if (i === index) slide.classList.remove('is-leaving');
    });
    projects.forEach((project, i) => project.classList.toggle('is-current', i === index));
    buttons.forEach((button, i) => button.setAttribute('aria-current', i === index ? 'true' : 'false'));
    stage.dataset.active = String(index);
    previous.disabled = index === 0;
    next.disabled = index === projects.length - 1;
  };
  const update = () => {
    frame = 0;
    if (!desktop.matches || performance.now() < pausedUntil) return;
    const art = canvas.getBoundingClientRect();
    const reference = Math.min(innerHeight * .62, Math.max(innerHeight * .35, art.top + art.height * .5));
    let best = 0;
    let bestDistance = Infinity;
    projects.forEach((project, i) => {
      const rect = project.getBoundingClientRect();
      const distance = Math.abs(rect.top + rect.height * .5 - reference);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = i;
      }
    });
    if (best !== current) activate(best);
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  function choose(index) {
    if (!desktop.matches) return;
    index = Math.min(projects.length - 1, Math.max(0, index));
    activate(index);
    clearTimeout(resumeTimer);
    pausedUntil = performance.now() + (motionPreference.matches ? 30 : 800);
    projects[index].scrollIntoView({ behavior: motionPreference.matches ? 'auto' : 'smooth', block: 'center' });
    resumeTimer = setTimeout(schedule, motionPreference.matches ? 50 : 850);
  }
  previous.addEventListener('click', () => choose(current - 1));
  next.addEventListener('click', () => choose(current + 1));
  const syncLayout = () => {
    section.classList.toggle('motion-ready', desktop.matches);
    if (desktop.matches) {
      activate(current);
      schedule();
    } else {
      resetMotion();
    }
  };
  layout.insertBefore(stage, stack);
  syncLayout();
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule, { passive: true });
  desktop.addEventListener?.('change', syncLayout);
  if ('IntersectionObserver' in window && !motionPreference.matches) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('mobile-reveal');
        observer.unobserve(entry.target);
      });
    }, { threshold: .14 });
    projects.forEach(project => observer.observe(project));
  }
  canvas.addEventListener('pointermove', event => {
    if (motionPreference.matches || !finePointer.matches || event.pointerType === 'touch') return;
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const x = Math.min(1, Math.max(0, (event.clientX - r.left) / r.width));
    const y = Math.min(1, Math.max(0, (event.clientY - r.top) / r.height));
    canvas.style.setProperty('--light-x', (x * 100) + '%');
    canvas.style.setProperty('--light-y', (y * 100) + '%');
    canvas.style.setProperty('--ornament-x', ((x - .5) * 26) + 'px');
    canvas.style.setProperty('--ornament-y', ((y - .5) * 26) + 'px');
    canvas.style.setProperty('--shot-x', ((x - .5) * 10) + 'px');
    canvas.style.setProperty('--shot-y', ((y - .5) * 8) + 'px');
    canvas.style.setProperty('--shot-rx', ((.5 - y) * 5) + 'deg');
    canvas.style.setProperty('--shot-ry', ((x - .5) * 6) + 'deg');
  }, { passive: true });
  canvas.addEventListener('pointerleave', resetMotion);
  motionPreference.addEventListener?.('change', resetMotion);
})();

/* Technical expertise: restrained, one-time reveal. */
(() => {
 const section=document.querySelector('#services');
 if(!section || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
 const items=[...section.querySelectorAll('.expert-feature,.expert-domain')];
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
   if(entry.isIntersecting){entry.target.classList.add('expert-in');observer.unobserve(entry.target);}
 }),{threshold:.12});
 items.forEach((item,i)=>{item.style.setProperty('--expert-delay',Math.min(i,4)*65+'ms');observer.observe(item);});
})();


/* Contact multi-select: native checkboxes with an accessible dropdown interface. */
(() => {
  const root = document.querySelector('#contact .contact-select');
  if (!root) return;
  const form = document.getElementById('brief');
  const trigger = root.querySelector('.contact-select-trigger');
  const value = root.querySelector('.contact-select-value');
  const panel = root.querySelector('.contact-select-panel');
  const selected = root.querySelector('.contact-selected');
  const clear = root.querySelector('.contact-clear');
  const done = root.querySelector('.contact-done');
  const inputs = [...root.querySelectorAll('input[name="need"]')];
  if (!form || !trigger || !value || !panel || !selected || !clear || !done || !inputs.length) return;
  const compact = matchMedia('(max-width: 650px)');
  let open = false;
  const labelFor = input => input.closest('label').querySelector('span').textContent.trim();
  const removeIcon = () => {
    const ns='http://www.w3.org/2000/svg';
    const svg=document.createElementNS(ns,'svg');
    svg.setAttribute('viewBox','0 0 24 24');
    svg.setAttribute('fill','none');
    svg.setAttribute('stroke','currentColor');
    svg.setAttribute('stroke-width','2');
    svg.setAttribute('stroke-linecap','round');
    svg.setAttribute('aria-hidden','true');
    svg.setAttribute('focusable','false');
    const path=document.createElementNS(ns,'path');
    path.setAttribute('d','m6 6 12 12M18 6 6 18');
    svg.append(path);
    return svg;
  };
  const render = () => {
    const checked=inputs.filter(input=>input.checked);
    trigger.dataset.count=String(checked.length);
    value.textContent=checked.length ? checked.length+(checked.length===1?' service selected':' services selected') : 'Select project services';
    clear.disabled=!checked.length;
    selected.replaceChildren();
    checked.forEach(input=>{
      const name=labelFor(input);
      const button=document.createElement('button');
      button.type='button';
      button.className='contact-selected-item';
      button.setAttribute('aria-label','Remove '+name);
      const text=document.createElement('span');
      text.textContent=name;
      button.append(text,removeIcon());
      button.addEventListener('click',()=>{
        input.checked=false;
        input.dispatchEvent(new Event('input',{bubbles:true}));
        trigger.focus({preventScroll:true});
      });
      selected.append(button);
    });
    selected.hidden=!checked.length;
  };
  const placePanel = () => {
    if(!open||compact.matches){panel.classList.remove('opens-up');return;}
    const rect=trigger.getBoundingClientRect(),below=innerHeight-rect.bottom,above=rect.top;
    panel.classList.toggle('opens-up',below<Math.min(panel.offsetHeight+12,380)&&above>below);
  };
  const setOpen = (next,focusTrigger=false) => {
    open=next;
    trigger.setAttribute('aria-expanded',String(open));
    panel.hidden=!open;
    if(open)placePanel();
    else panel.classList.remove('opens-up');
    if(focusTrigger)trigger.focus({preventScroll:true});
  };
  trigger.addEventListener('click',()=>setOpen(!open));
  trigger.addEventListener('keydown',event=>{
    if(event.key==='ArrowDown'||event.key==='ArrowUp'){
      event.preventDefault();
      setOpen(true);
      const target=event.key==='ArrowUp'?inputs[inputs.length-1]:(inputs.find(input=>input.checked)||inputs[0]);
      target.focus();
    }
  });
  panel.addEventListener('keydown',event=>{
    const index=inputs.indexOf(event.target);
    if(index<0)return;
    let target;
    if(event.key==='ArrowDown')target=(index+1)%inputs.length;
    else if(event.key==='ArrowUp')target=(index+inputs.length-1)%inputs.length;
    else if(event.key==='Home')target=0;
    else if(event.key==='End')target=inputs.length-1;
    else return;
    event.preventDefault();
    inputs[target].focus();
  });
  root.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&open){event.preventDefault();setOpen(false,true);}
  });
  root.addEventListener('focusout',event=>{
    if(open&&event.relatedTarget&&!root.contains(event.relatedTarget))setOpen(false);
  });
  document.addEventListener('pointerdown',event=>{
    if(open&&!root.contains(event.target))setOpen(false);
  });
  done.addEventListener('click',()=>setOpen(false,true));
  clear.addEventListener('click',()=>{
    inputs.forEach(input=>input.checked=false);
    form.dispatchEvent(new Event('input',{bubbles:true}));
    render();
    trigger.focus({preventScroll:true});
  });
  inputs.forEach(input=>input.addEventListener('input',render));
  document.querySelectorAll('[data-pick]').forEach(link=>link.addEventListener('click',()=>render()));
  window.addEventListener('resize',placePanel,{passive:true});
  compact.addEventListener?.('change',placePanel);
  form.addEventListener('reset',()=>requestAnimationFrame(render));
  render();
  setOpen(false);
  root.classList.add('select-ready');
})();

/* Natural chapter navigation and scroll-linked stacking. All stages remain in the document. */
(() => {
  const sequence = document.querySelector('#process .immersive-sequence');
  if (!sequence) return;
  const track = sequence.querySelector('.immersive-track');
  if (!track) return;
  const rows = Array.from(track.querySelectorAll('.immersive-row'));
  if (rows.length !== 4) return;
  const panels = rows.map(row => row.querySelector('.immersive-panel'));
  if (panels.some(panel => !panel)) return;
  const stackMedia = window.matchMedia('(min-width: 900px) and (min-height: 680px)');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const nav = document.createElement('nav');
  nav.className = 'journey-chapters';
  nav.setAttribute('aria-label','Project stages');
  const buttons = panels.map((panel,index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'journey-chapter';
    const label = panel.querySelector('h3').textContent.trim();
    const number = document.createElement('span');
    number.className = 'journey-chapter-number';
    number.textContent = String(index+1).padStart(2,'0');
    number.setAttribute('aria-hidden','true');
    const title = document.createElement('span');
    title.className = 'journey-chapter-label';
    title.textContent = label;
    button.setAttribute('aria-label','Go to stage '+(index+1)+': '+label);
    button.append(number,title);
    button.addEventListener('click',() => go(index));
    nav.append(button);
    return button;
  });
  sequence.insertBefore(nav,track);
  let raf = null, active = -1, stacked = false;
  const clamp = (value,min,max) => Math.max(min,Math.min(max,value));

  // Read natural document positions from the untransformed layout heights,
  // not the sticky boxes' visual positions. Direct stage selection stays accurate.
  function geometry() {
    const gap = parseFloat(window.getComputedStyle(track).rowGap) || 0;
    const start = track.getBoundingClientRect().top + window.scrollY;
    let cursor = start;
    const starts = rows.map(row => {
      const absolute = cursor;
      cursor += row.offsetHeight + gap;
      return absolute;
    });
    const tops = rows.map(row => stacked ? (parseFloat(window.getComputedStyle(row).top) || 88) : 88);
    return {starts,tops,gap};
  }

  function update() {
    raf = null;
    const {starts,tops} = geometry();
    const y = window.scrollY;
    let index = 0;
    for (let i = 1; i < rows.length; i++) if (y >= starts[i] - tops[i] - 2) index = i;
    if (index !== active) {
      active = index;
      buttons.forEach((button,i) => {
        if (i === active) button.setAttribute('aria-current','step');
        else button.removeAttribute('aria-current');
      });
    }
    buttons.forEach((button,i) => {
      const begin = starts[i] - tops[i];
      const end = i < rows.length-1 ? starts[i+1] - tops[i+1] : begin + Math.max(1,rows[i].offsetHeight);
      const progress = i < active ? 1 : i > active ? 0 : clamp((y-begin)/Math.max(1,end-begin),.045,1);
      button.style.setProperty('--journey-progress',String(progress));
    });
    rows.forEach((row,i) => {
      if (!stacked || i === rows.length-1) {
        row.style.removeProperty('--chapter-scale');
        return;
      }
      const nextThreshold = starts[i+1] - tops[i+1];
      const fadeSize = Math.min(250,Math.max(110,row.offsetHeight*.6));
      const depth = clamp((y-(nextThreshold-fadeSize))/fadeSize,0,1);
      row.style.setProperty('--chapter-scale',(1-.034*depth).toFixed(4));
    });
  }
  function schedule() {
    if (raf === null) raf = window.requestAnimationFrame(update);
  }
  function go(index) {
    const {starts,tops} = geometry();
    window.scrollTo({
      top: Math.max(0,starts[index]-tops[index]+3),
      behavior: reduced.matches ? 'instant' : 'smooth'
    });
  }
  function adapt() {
    stacked = stackMedia.matches && !reduced.matches;
    if (stacked) sequence.setAttribute('data-journey-stacked','');
    else sequence.removeAttribute('data-journey-stacked');
    sequence.style.setProperty('--journey-nav-height',nav.offsetHeight+'px');
    schedule();
  }
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',adapt,{passive:true});
  for (const query of [stackMedia,reduced]) {
    if (typeof query.addEventListener === 'function') query.addEventListener('change',adapt);
    else if (typeof query.addListener === 'function') query.addListener(adapt);
  }
  if (typeof ResizeObserver === 'function') new ResizeObserver(adapt).observe(nav);
  adapt();
})();

