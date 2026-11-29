/* Review: moves the dessert table behind the Creations section. One requestAnimationFrame loop, transform only, paused off screen. */
(() => {
  const sec = document.getElementById('tray'), layer = sec && sec.querySelector('.tbl-in'); if (!layer) return;
  const th = sec.querySelector('.th');
  const band = () => sec.style.setProperty('--hd', Math.round(th.offsetTop + th.offsetHeight + 24) + 'px');
  band(); addEventListener('resize', band); document.fonts && document.fonts.ready.then(band);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const phone = matchMedia('(max-width:800px)').matches;
  let px = 0, py = 0, tx = 0, ty = 0, vis = false, raf = 0; const t0 = performance.now();
  addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; px = e.clientX / innerWidth - .5; py = e.clientY / innerHeight - .5; }, { passive: true });
  new IntersectionObserver(([en]) => { vis = en.isIntersecting; if (vis && !raf) raf = requestAnimationFrame(tick); }).observe(sec);
  function tick(now) {
    raf = 0; if (!vis) return;
    const s = (now - t0) / 1000, r = sec.getBoundingClientRect(), k = (innerHeight - r.top) / (innerHeight + r.height) - .5; // -.5 .. .5 while passing
    tx += (px - tx) * .05; ty += (py - ty) * .05;
    const dx = phone ? Math.sin(s / 9) * 18 : Math.sin(s / 14) * 1.4, dy = Math.cos(s / 17) * 1.2 - k * 10;
    layer.style.transform = `translate3d(${dx - tx * 2}%,${dy - ty * 2}%,0) scale(${1.05 + .03 * Math.sin(s / 20)}) rotate(${Math.sin(s / 23) * .5}deg)`;
    raf = requestAnimationFrame(tick);
  }
})();
