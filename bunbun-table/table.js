/* Review: a very slow breathing drift on the table panorama (at most 2.5% zoom, so nothing is cut off). Paused off screen. */
(() => {
  const fig = document.querySelector('.pano'), layer = fig && fig.querySelector('.pano-in'); if (!layer) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let vis = false, raf = 0, px = 0, tx = 0; const t0 = performance.now();
  addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') px = e.clientX / innerWidth - .5; }, { passive: true });
  new IntersectionObserver(([en]) => { vis = en.isIntersecting; if (vis && !raf) raf = requestAnimationFrame(tick); }).observe(fig);
  function tick(now) {
    raf = 0; if (!vis) return;
    const s = (now - t0) / 1000, r = fig.getBoundingClientRect(), k = (innerHeight - r.top) / (innerHeight + r.height); // 0..1 while passing
    tx += (px - tx) * .04;
    const sc = 1.012 + .012 * Math.sin(s / 7);
    layer.style.transform = `translate3d(${-tx * .8}%,${(.5 - k) * 1.2}%,0) scale(${sc}) rotate(${Math.sin(s / 11) * .35}deg)`;
    raf = requestAnimationFrame(tick);
  }
})();
