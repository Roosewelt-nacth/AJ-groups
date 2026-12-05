/* Smooth scrolling with Lenis (assets/vendor/lenis.min.js, MIT). Laptops and desktops only: touch keeps the phone's own scrolling,
   and reduced motion turns it off. Stops itself while the menu or a full-screen viewer is open, in-page links keep the existing motion wipe. */
(function () {
  var root = document.documentElement;
  if (!window.Lenis || root.classList.contains('gated') || matchMedia('(prefers-reduced-motion: reduce)').matches || matchMedia('(pointer: coarse)').matches) return;
  var lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95, smoothWheel: true, prevent: function (n) { return !!(n.closest && n.closest('[data-lenis-prevent],dialog,.pv,.menu')); } });
  window.__lenis = lenis;
  (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(performance.now());
  /* pause while something sits over the page */
  var sync = function () { var busy = root.classList.contains('menu-open') || document.body.classList.contains('pvon'); if (busy) lenis.stop(); else lenis.start(); };
  var mo = new MutationObserver(sync); mo.observe(root, { attributes: true, attributeFilter: ['class'] }); mo.observe(document.body, { attributes: true, attributeFilter: ['class'] });
  /* jumps made by other scripts (the motion wipe) are picked up by Lenis from the native scroll event, so it never pulls back */
})();
