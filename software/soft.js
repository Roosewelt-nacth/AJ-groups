/* Smooth scroll, the pinned work rail, number counts, the project planner and the colour tunnel. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const G = window.gsap;
  let lenis;
  if (G) G.registerPlugin(ScrollTrigger);
  if (G && !RM && window.Lenis && !matchMedia('(pointer:coarse)').matches) {
    lenis = window.AJlenis = new Lenis({ lerp: .1 }); lenis.on('scroll', ScrollTrigger.update); G.ticker.add((t) => lenis.raf(t * 1000)); G.ticker.lagSmoothing(0);
  }
  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => { const t = $(a.getAttribute('href')); if (!t) return; e.preventDefault(); lenis ? lenis.scrollTo(t, {}) : t.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }); }));
  if (G && !RM) {
    $$('.services li').forEach((li) => G.from(li, { y: 46, opacity: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: li, start: 'top 92%' } }));
    $$('.proof b').forEach((b) => { const n = +b.dataset.n, o = { v: n ? n * 1.46 : 8 }; G.to(o, { v: n, duration: 1.6, ease: 'power3.out', onUpdate: () => { b.textContent = n % 1 ? o.v.toFixed(1) : Math.round(o.v); }, scrollTrigger: { trigger: b, start: 'top 88%' } }); });
  }

  /* planner: plain rules, no AI service behind it */
  const pick = { need: '', have: '', when: '' }; let idea = '';
  const FIRST = { 'Just an idea': 'A short call to shape the idea and agree the one thing it must do well.', 'A design': 'A review of your design, with what is ready to build and what is missing.', 'A live product': 'A measured audit of what you have today: speed, errors and code health.' };
  const BUILD = {
    'A website': ['Page plan and words, approved before design.', 'A working preview link you can open on your phone.', 'Launch with search, speed and enquiry checks.'],
    'A mobile app': ['Screens you can tap through before any code.', 'Android and iOS test builds on your own phone.', 'Store listing, release and crash monitoring.'],
    'A web platform': ['Data model, roles and the first user journey.', 'A working core with sign-in, used by a small group.', 'Dashboards, backups and handover notes.'],
    'AI or automation': ['Find the repeat task that costs you most.', 'A small pilot on real examples, with a person checking.', 'Roll out with limits, logs and a way to switch it off.'],
    'My app made faster': ['Benchmarks on real devices and slow networks.', 'Fixes in order of impact.', 'A before and after report you can keep.'],
    'Someone to maintain it': ['Repository clean-up and a health report.', 'A monthly rhythm for updates and fixes.', 'Clear notes so you are never locked in.'] };
  function out() {
    const L = []; if (pick.have) L.push(FIRST[pick.have]); if (pick.need) L.push(...BUILD[pick.need]);
    const o = $('#po'); o.replaceChildren(...(L.length ? L : ['Choose what you need and a plan appears here.']).map((x) => { const li = document.createElement('li'); li.textContent = x; return li; }));
    if (G && !RM) G.from(o.children, { y: 12, opacity: 0, stagger: .06, duration: .45 });
    const m = ['Hi AJ Software Solutions, I would like to plan a project.', idea && 'My idea: ' + idea, pick.need && 'I need: ' + pick.need, pick.have && 'I have: ' + pick.have, pick.when && 'Start: ' + pick.when].filter(Boolean).join('\n');
    $('#pw').href = 'https://wa.me/918807893624?text=' + encodeURIComponent(m);
    if (pick.need) dispatchEvent(new CustomEvent('aj:plan', { detail: $('#pw').href }));
  }
  $$('.opts').forEach((g) => $$('button', g).forEach((b) => { b.setAttribute('aria-pressed', 'false'); b.addEventListener('click', () => { $$('button', g).forEach((x) => x.setAttribute('aria-pressed', String(x === b))); pick[g.dataset.k] = b.textContent; out(); }); }));

  addEventListener('aj:idea', (e) => { idea = e.detail.idea; const b = $$('.opts[data-k=need] button').find((x) => x.textContent === e.detail.need); if (b) b.click(); });

  /* tunnel: nested frames, each nearer one shifts less, so it looks down a corridor of colour */
  const tn = $('.tn'), N = 54, stops = [[14, 16, 26], [26, 30, 58], [38, 58, 176], [72, 54, 190], [142, 34, 150], [196, 34, 92], [206, 58, 34], [120, 22, 48], [30, 12, 40]];
  for (let i = 0; i < N; i++) { const f = i / (N - 1) * (stops.length - 1), a = Math.min(stops.length - 2, f | 0), k = f - a, el = document.createElement('i'); el.style.background = `rgb(${stops[a].map((v, j) => Math.round(v + (stops[a + 1][j] - v) * k))})`; tn.append(el); }
  const fr = [...tn.children]; let mx = .12, my = -.1, x = 0, y = 0, on = false;
  const draw = (t) => { x += (mx - x) * .06; y += (my - y) * .06; fr.forEach((e, i) => { const d = i / (N - 1), s = 1 - d * (.72 + .025 * Math.sin(t / 1600)); e.style.transform = `translate(${x * d * 46}%,${y * d * 46}%) scale(${s})`; }); };
  const loop = (t) => { if (!on) return; draw(t); requestAnimationFrame(loop); };
  addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
  if (RM) { x = mx; y = my; draw(0); } else new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; if (on && !was) requestAnimationFrame(loop); }).observe(tn);
})();
