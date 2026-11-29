/* Animates the pinned table behind the menu. Laptops: a slow breathing drift. Phones: the table pans from its left edge to its right edge as you scroll through the menu. */
(() => {
  const sec = document.getElementById('tray'), layer = sec && sec.querySelector('.tbl-in'); if (!layer) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const phone = matchMedia('(max-width:800px)').matches;
  let vis = false, raf = 0, px = 0, tx = 0; const t0 = performance.now();
  addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') px = e.clientX / innerWidth - .5; }, { passive: true });
  new IntersectionObserver(([en]) => { vis = en.isIntersecting; if (vis && !raf) raf = requestAnimationFrame(tick); }).observe(sec);
  function tick(now) {
    raf = 0; if (!vis) return;
    const s = (now - t0) / 1000;
    if (phone) {                                   // pan from the left edge of the table to the right edge and back
      const r = sec.getBoundingClientRect(), span = layer.offsetWidth - innerWidth, f = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
      layer.style.transform = `translate3d(${-span * f}px,0,0)`;
    } else {
      tx += (px - tx) * .04;
      layer.style.transform = `translate3d(${-tx * 1.2}%,${Math.sin(s / 13) * .6}%,0) scale(${1.02 + .015 * Math.sin(s / 8)})`;
    }
    raf = requestAnimationFrame(tick);
  }
})();
