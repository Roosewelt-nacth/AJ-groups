/* Drives the landing sequence (idea, structure, product), the visitor's own idea, and the command bar. Plain rules, no AI service. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches, G = window.gsap, go = (t) => { const e = $(t); if (!e) return; if (window.AJlenis) window.AJlenis.scrollTo(e); else e.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }); };
  const A = window.AJ = { s: RM || !G ? 1 : 0, p: 0 };
  const IDEAS = [
    { p: 0, m: 'Bakery orders on WhatsApp', t: 'I run a bakery. I want orders on WhatsApp.', r: 'Built: Bun Bun Cafe, a guided order chat that ends in one message.' },
    { p: 1, m: 'Track spending in two taps', t: 'I want an app that tracks spending in two taps.', r: 'Built: Spend Tap, native on Android and iOS.' },
    { p: 2, m: 'Plan our team’s visits', t: 'Our team plans visits across the whole city.', r: 'Built: Carols planner, with maps, roles and a live database.' },
    { p: 3, m: 'A site for our yearly event', t: 'Our yearly event needs a site we can reuse.', r: 'Built: Vimusement, updated by editing one file.' }];
  const RULES = [
    [/\b(ai|automat\w*|chat ?bots?|assistants?|repl(y|ies))\b/i, 0, 'AI or automation', 'an assistant for the questions you answer most, with a person able to step in'],
    [/\b(slow|speed|fast(er)?|performance|optimi\w*|crash\w*)\b/i, 2, 'My app made faster', 'a measured audit on real devices, then fixes in order of impact'],
    [/\b(maintain|maintenance|fix|repo|legacy|update)\b/i, 2, 'Someone to maintain it', 'a health report on your code and a steady rhythm of updates'],
    [/\b(app|apps|android|ios|iphone|track\w*|finance|money|fitness|gym)\b/i, 1, 'A mobile app', 'tappable screens first, then test builds on your own phone'],
    [/\b(book\w*|schedul\w*|clinic|doctor|hospital|school|college|team|staff|dashboard|platform|crm|inventory|deliver\w*|portal|church|saas)\b/i, 2, 'A web platform', 'sign-in, roles and the one journey your users repeat most'],
    [/\b(event|wedding|fest\w*|conference|fund\w*|charity|ngo)\b/i, 3, 'A website', 'an event site your team can reuse each year']];
  if (matchMedia('(max-width:860px)').matches) IDEAS.forEach((d) => { d.t = d.m; });
  const match = (t) => { const r = RULES.find((x) => x[0].test(t)); return r ? { p: r[1], need: r[2], why: r[3] } : { p: 0, need: 'A website', why: 'a fast site that turns visits into enquiries or orders on WhatsApp' }; };

  /* ---------- the sequence ---------- */
  const inp = $('#idea'), st = $$('.stage li'), res = $('.res'); let i = 0, tl = null, mine = false;
  const stage = (n) => st.forEach((l, k) => l.classList.toggle('on', k <= n));
  const link = (txt, href) => { const a = document.createElement('a'); a.href = href; a.textContent = txt; a.onclick = (e) => { e.preventDefault(); go(href); }; return a; };
  const say = (t, l) => { res.replaceChildren(t + ' ', ...(l ? [l] : [])); };
  function play(d, done) {
    if (tl) tl.kill();
    const swap = () => { A.p = d.p; };
    if (RM || !G) { swap(); A.s = 1; stage(2); say(d.r, d.l); return; }
    tl = G.timeline({ onComplete: done });
    tl.to(A, { s: 0, duration: A.s > .02 ? 1 : 0, ease: 'power2.inOut' }).add(() => { swap(); stage(0); res.replaceChildren(); });
    if (!d.typed) { const o = { n: 0 }; tl.to(o, { n: d.t.length, duration: d.t.length * .036, ease: 'none', onUpdate: () => { if (!mine) inp.placeholder = d.t.slice(0, Math.round(o.n)); } }); } else tl.to({}, { duration: .25 });
    tl.add(() => stage(1)).to(A, { s: .52, duration: 1.15, ease: 'power3.inOut' }).to({}, { duration: .3 }).add(() => stage(2)).to(A, { s: 1, duration: 1.35, ease: 'power3.inOut' }, '<.1').add(() => say(d.r, d.l), '-=.4').to({}, { duration: 4.2 });
  }
  const next = () => { if (mine) return; const d = IDEAS[i++ % IDEAS.length]; play(d, next); };
  if (RM || !G) inp.placeholder = IDEAS[0].t;
  inp.addEventListener('focus', () => { if (!mine) inp.placeholder = 'I run a…'; mine = true; });
  function mineIs(t) {
    mine = true; const m = match(t); inp.value = t; A.idea = t;
    play({ p: m.p, typed: true, r: `We would start with ${m.why}. Shown: ${['Bun Bun Cafe', 'Spend Tap', 'Carols planner', 'Vimusement'][m.p]}, one of our projects.`, l: link('Plan this', '#plan') });
    dispatchEvent(new CustomEvent('aj:idea', { detail: { need: m.need, idea: t } }));
  }
  $('#askf').addEventListener('submit', (e) => { e.preventDefault(); const t = inp.value.trim(); if (!t) { mine = true; inp.placeholder = 'Tell us about your business first'; inp.focus(); return; } inp.blur(); mineIs(t); });
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => setTimeout(next, 500));
  if (G && !RM) G.from('.say h1 span', { yPercent: 40, opacity: 0, duration: 1, stagger: .12, ease: 'power3.out' });
  document.addEventListener('visibilitychange', () => { if (tl) tl.paused(document.hidden); });

  /* ---------- command bar ---------- */
  const bar = $('#bar'), cmd = $('#cmd'), q = $('#cq'), list = $('#cmd .list'), word = $('#bar .q span'), tabs = $$('.tabs a'), hi = $('.tabs i'), goB = $('#bar .go');
  const wa = 'https://wa.me/918807893624';
  const ITEMS = [
    ['Go to', 'What we do', 'services', () => go('#services')], ['Go to', 'Selected work', 'work projects portfolio', () => go('#work')], ['Go to', 'Measured results', 'speed numbers proof', () => go('.proof')], ['Go to', 'Plan your project', 'start quote', () => go('#plan')], ['Go to', 'WhatsApp us', 'contact talk call', () => open(wa, '_blank', 'noopener')],
    ['Projects', 'Bun Bun Cafe', 'bakery website order food', 'https://ajgroups.co/bunbun/', 'bunbun-m.webp'], ['Projects', 'Spend Tap', 'app apps android ios money', 'https://github.com/Roosewelt-nacth/spend-tap', 'spendtap.png'], ['Projects', 'AJ GROUPS', '3d website brand', 'https://ajgroups.co/', 'ajgroups-m.webp'], ['Projects', 'Carols planner', 'platform database maps', 'https://roosewelt-nacth.github.io/carols/', 'carols-m.webp'], ['Projects', 'Vimusement', 'event website', 'https://roosewelt-nacth.github.io/Vimusement/', 'vimusement-m.webp'],
    ['Quick answers', 'What does it cost?', 'cost price pricing budget', 'It depends on what you need. Plan your project in three taps and send it to us on WhatsApp, and we will reply about the price.'], ['Quick answers', 'How long does it take?', 'time timeline deadline weeks', 'It depends on the size. Tell us when you want to start and we will talk through dates with you.'], ['Quick answers', 'Do you build apps?', 'app apps android ios mobile show apps', 'Yes. Native Android and iOS, or one codebase for both. Spend Tap is an example you can open.'], ['Quick answers', 'Can you take over existing code?', 'maintain repo legacy existing optimise', 'Yes. We start with a health report, then maintain, benchmark and improve it.']];
  let shown = [], at = 0;
  function draw(ans) {
    const t = q.value.trim(), w = t.toLowerCase().split(/\s+/).filter((x) => x.length > 1);
    shown = ITEMS.filter((it) => !w.length || w.some((x) => (it[1] + ' ' + it[2]).toLowerCase().includes(x)));
    if (t) shown = shown.concat([['Build it', `Build: “${t}”`, '', () => { go('#top'); mineIs(t); }]]);
    at = Math.min(at, shown.length - 1); list.replaceChildren(); let g = '', box; const K = { 'Go to': 'nav', Projects: 'prj', 'Build it': 'bld' };
    shown.forEach((it, k) => {
      if (it[0] !== g) { g = it[0]; box = document.createElement('div'); box.className = 'gp ' + (K[g] || ''); const h = document.createElement('h3'); h.textContent = g; box.append(h); list.append(box); }
      const b = document.createElement('button'); b.type = 'button'; b.className = 'it' + (k === at ? ' on' : '');
      if (it[4]) { const im = new Image(); im.src = 'shots/' + it[4]; im.alt = ''; b.append(im); }
      if (it[4]) { const e = document.createElement('em'); e.textContent = it[1]; b.append(e); b.setAttribute('aria-label', it[1] + ', opens in a new tab'); } else b.append(it[1]);
      b.onclick = () => run(it); box.append(b);
      if (ans === it) { const d = document.createElement('p'); d.className = 'an'; d.setAttribute('role', 'status'); d.textContent = it[3]; box.append(d); setTimeout(() => d.scrollIntoView({ block: 'nearest' })); }
    });
  }
  function run(it) { if (it[0] === 'Quick answers') { at = shown.indexOf(it); draw(it); return; } shut(); if (it[0] === 'Projects') open(it[3], '_blank', 'noopener'); else it[3](); }
  const up = () => { if (cmd.open) return; q.value = ''; at = 0; draw(); cmd.showModal(); window.AJlenis && window.AJlenis.stop(); if (matchMedia('(pointer:coarse)').matches) $('#cmd .x').focus({ preventScroll: true }); else q.focus(); fit(); };
  /* keep the panel above the phone keyboard */
  const vv = window.visualViewport, fit = () => { if (!vv || !cmd.open) return; const gap = Math.max(0, innerHeight - vv.height - vv.offsetTop); cmd.style.bottom = gap > 60 ? gap + 8 + 'px' : ''; cmd.style.maxHeight = gap > 60 ? vv.height - 16 + 'px' : ''; };
  if (vv) { vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit); }
  const shut = () => { if (cmd.open) cmd.close(); };
  cmd.addEventListener('close', () => window.AJlenis && window.AJlenis.start());
  $('#bar .q').onclick = up; goB.onclick = (e) => { if (goB.classList.contains('ready')) return; e.preventDefault(); go('#plan'); };
  tabs.forEach((t) => { t.onclick = (e) => { e.preventDefault(); e.stopImmediatePropagation(); go(t.getAttribute('href')); }; }); $('#cmd .x').onclick = shut;
  cmd.addEventListener('click', (e) => { if (e.target === cmd) shut(); });
  q.addEventListener('input', () => { at = 0; draw(); });
  q.addEventListener('keydown', (e) => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); at = (at + (e.key === 'ArrowDown' ? 1 : -1) + shown.length) % shown.length; draw(); $('.it.on', list).scrollIntoView({ block: 'nearest' }); } });
  $('#cmd form').addEventListener('submit', (e) => { e.preventDefault(); if (shown[at]) run(shown[at]); });
  addEventListener('keydown', (e) => { if (e.key === '/' && !cmd.open && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); up(); } });
  /* where you are, what you could ask, and the button that follows the plan */
  const SEC = [['#services', 'Services'], ['#work', 'Work'], ['#ai', 'AI leads, engineers decide'], ['#proof', 'Measured results'], ['#plan', 'Your plan']], ASK = ['What do you want to build?', 'An app for my gym?', 'What does it cost?', 'Make my site faster', 'Orders on WhatsApp?'];
  let tick = 0, said = '', k = 0, now = -2, W0 = 0; const ph = matchMedia('(max-width:860px)');
  const tell = (t) => { if (t === said) return; said = t; const b = document.createElement('b'); b.textContent = t; word.replaceChildren(b); };
  const mark = () => {
    tick = 0; const m = innerHeight * .5; let n = -1; SEC.forEach(([s], i) => { const r = $(s).getBoundingClientRect(); if (r.top < m && r.bottom > m) n = i; });
    bar.style.setProperty('--p', Math.min(1, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)));
    bar.classList.toggle('off', $('.tunnel').getBoundingClientRect().top < innerHeight * .5);
    if (n !== now || W0 !== innerWidth) { now = n; W0 = innerWidth; tabs.forEach((t, i) => t.setAttribute('aria-current', String(i === n))); hi.style.opacity = n < 0 ? 0 : 1; if (n >= 0) { hi.style.width = tabs[n].offsetWidth + 'px'; hi.style.transform = `translateX(${tabs[n].offsetLeft}px)`; } }
    if (n === 1) { const c = $('.nums .on'); tell(c ? `Work, ${c.textContent} of ${$$('.nums button').length}` : 'Work'); } else tell(n < 0 ? ASK[k % ASK.length] : SEC[n][1]);
  };
  setInterval(() => { if (now < 0 && !document.hidden && !RM) { k++; mark(); } }, 3600);
  addEventListener('scroll', () => { if (!tick) tick = requestAnimationFrame(mark); }, { passive: true }); addEventListener('resize', mark); new MutationObserver(mark).observe($('.nums'), { subtree: true, attributes: true, attributeFilter: ['class'] }); mark(); document.fonts && document.fonts.ready.then(() => { W0 = 0; mark(); });
  addEventListener('aj:plan', (e) => { goB.href = e.detail; goB.target = '_blank'; goB.rel = 'noopener'; goB.classList.add('ready'); goB.textContent = ph.matches ? 'Send plan' : 'Send my plan'; });
  if (ph.matches) goB.textContent = 'Start';
  addEventListener('aj:idea', () => { bar.classList.add('busy'); setTimeout(() => bar.classList.remove('busy'), 4200); });
})();
