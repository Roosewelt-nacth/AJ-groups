/* Review: moves the dessert table behind the landing. One requestAnimationFrame loop, transform only, paused off screen. */
(() => {
  const sec = document.getElementById('home'), layer = sec && sec.querySelector('.tbl-in'); if (!layer) return;
  const root = document.documentElement;
  setTimeout(() => root.classList.add('tbl-on'), 300);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const phone = matchMedia('(max-width:860px)').matches;
  let px = 0, py = 0, tx = 0, ty = 0, vis = true, raf = 0;
  const t0 = performance.now();
  addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; px = e.clientX / innerWidth - .5; py = e.clientY / innerHeight - .5; }, { passive: true });
  new IntersectionObserver(([en]) => { vis = en.isIntersecting; if (vis && !raf) raf = requestAnimationFrame(tick); }).observe(sec);
  function tick(now) {
    raf = 0; if (!vis) return;
    const s = (now - t0) / 1000, h = sec.offsetHeight || innerHeight, k = Math.min(1, Math.max(0, scrollY / h));
    tx += (px - tx) * .05; ty += (py - ty) * .05;                       // pointer, eased
    // a slow wander across the table: phones pan side to side to show every dessert
    const dx = phone ? Math.sin(s / 9) * 24 : Math.sin(s / 14) * 1.6, dy = phone ? Math.cos(s / 13) * 2 : Math.cos(s / 17) * 1.4;
    const sc = 1.04 + .04 * Math.sin(s / 20) + .08 * k;
    layer.style.transform = `translate3d(${dx - tx * 2.2}%,${dy - ty * 2.2 + k * 14}%,0) scale(${sc}) rotate(${Math.sin(s / 23) * .6}deg)`;
    layer.style.opacity = 1 - k * .5;
    raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);
})();
