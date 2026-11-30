/* Selected work: one tile forward. On laptops it advances by itself until the visitor takes over; on phones it follows the swipe. */
(() => {
  const list = document.querySelector('.show'), T = [...document.querySelectorAll('.wk')], nums = document.querySelector('.nums'), bar = document.querySelector('.bar b');
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches, ph = matchMedia('(max-width:860px)');
  let cur = -1, auto = !RM && !ph.matches, seen = false, hold = false, p = 0, last = 0;
  const place = () => { bar.style.transform = `scaleX(${(cur + 1) / T.length})`; };
  const stop = () => { auto = false; place(); };
  const B = T.map((t, i) => { const n = document.createElement('button'); n.type = 'button'; n.textContent = i + 1; n.setAttribute('aria-label', 'Project ' + (i + 1) + ', ' + t.querySelector('h3').textContent); n.onclick = () => { set(i); stop(); if (ph.matches) list.scrollTo({ left: T[i].offsetLeft - (innerWidth - T[i].offsetWidth) / 2, behavior: RM ? 'auto' : 'smooth' }); }; nums.append(n); return n; });
  function set(i) { if (i === cur) return; cur = i; p = 0; T.forEach((t, k) => t.classList.toggle('on', k === i)); B.forEach((n, k) => { n.classList.toggle('on', k === i); n.setAttribute('aria-current', String(k === i)); }); if (!auto) place(); }
  T.forEach((t, i) => t.querySelector('.sel').addEventListener('click', () => { set(i); stop(); }));
  list.addEventListener('scroll', () => { if (!ph.matches) return; const c = list.scrollLeft + innerWidth / 2; let b = 0; const d = (t) => Math.abs(t.offsetLeft + t.offsetWidth / 2 - c); T.forEach((t, k) => { if (d(t) < d(T[b])) b = k; }); set(b); }, { passive: true });
  list.addEventListener('pointerenter', () => { hold = true; }); list.addEventListener('pointerleave', () => { hold = false; }); list.addEventListener('focusin', stop);
  new IntersectionObserver(([e]) => { const was = seen; seen = e.isIntersecting; if (seen && !was && auto) { last = 0; requestAnimationFrame(tick); } }, { threshold: .4 }).observe(list);
  function tick(t) { if (!seen || !auto) return; if (last && !hold) p += Math.min(100, t - last) / 5500; last = t; if (p >= 1) set((cur + 1) % T.length); bar.style.transform = `scaleX(${p})`; requestAnimationFrame(tick); }
  set(0);
})();
