/* Alven Studio, selected work: the work stream (after a portfolio-site reference video) and a project viewer.
   1. Hold: when the section comes near, the stage holds on screen and loads the five cover images, with a counter.
   2. Rise: once they are in, the covers rise from one stack straight into the stream (the opening collage in work-open.js plays the burst).
   3. Stream: scrolling carries each project up through the stage on its own coloured plate: it rises lying back,
      stands upright in the middle, then tips away; the giant outlined name, counter and details follow.
   Content comes from the ALVEN Studio portfolio deck (2026). */
(function () {
  'use strict';
  var IMG = '../assets/alven/work/';
  var WORK = [
    { n: '01', kind: 'Client work', name: 'Full House', tags: 'Brand identity · Stationery', pc: '#f2c200', cover: 'fullhouse-1', fp: '46% 55%',
      line: 'A bold FH monogram in a high-contrast serif, carried across stationery, staff ID and digital touchpoints in a confident black-and-yellow system.',
      del: ['Monogram & wordmark', 'Business cards', 'Staff ID card', 'App icon'], note: 'Personal details blurred for privacy.',
      g: [['fullhouse-1', 1600, 1495, 'Business cards'], ['fullhouse-2', 648, 1059, 'Staff ID card'], ['fullhouse-3', 1388, 1388, 'App icon']] },
    { n: '02', kind: 'Client work', name: 'Glavik Living', tags: 'Brand identity · Digital', pc: '#c8b49a', cover: 'glavik-1', fp: '50% 45%',
      line: 'A monogram that folds the G and L of Glavik Living into the silhouette of a chair: calm, warm and crafted, like the furniture it signs.',
      del: ['Logo & wordmark', 'Signage', 'Digital interface', 'Packaging', 'Brand line'], note: '',
      g: [['glavik-1', 1426, 1572, 'The mark in place'], ['glavik-2', 760, 1268, 'Stationery'], ['glavik-3', 996, 1268, 'Digital interface'], ['glavik-4', 1382, 1268, 'Product mark'], ['glavik-5', 1288, 1248, 'Signage'], ['glavik-6', 1110, 1248, 'Brand line'], ['glavik-7', 722, 1248, 'Full board']] },
    { n: '03', kind: 'Client work', name: 'Bun Bun Bakes', tags: 'Brand identity · Print', pc: '#6b4438', cover: 'bunbun-1', fp: '32% 50%',
      line: 'A fine-line monogram for a bakery, paired with an elegant serif and a cream-and-cocoa palette that feels as soft as the bakes.',
      del: ['Logo & wordmark', 'Colour palette', 'Business cards', 'Seal', 'Tags'], note: '',
      g: [['bunbun-1', 1600, 1196, 'Logo'], ['bunbun-2', 1600, 1125, 'Business cards'], ['bunbun-3', 1492, 1188, 'Palette'], ['bunbun-4', 1600, 977, 'Seal'], ['bunbun-5', 1486, 1048, 'Tags']] },
    { n: '04', kind: 'Self-initiated concept', name: 'Lay’s · Five Elements', tags: 'Packaging concept', pc: '#d42a22', cover: 'lays-3', fp: '55% 50%',
      line: 'Five elements of nature, Air, Fire, Space, Earth and Water, stand for five Lay’s flavours, then unite in one assorted pack. Illustration and texture speak to children and teens.',
      del: ['Air · Fire · Space', 'Earth · Water', 'Assorted pack'], note: 'Unofficial concept, not affiliated with Lay’s.',
      g: [['lays-1', 1600, 1036, 'The range'], ['lays-2', 1054, 674, 'Air'], ['lays-3', 906, 676, 'Fire'], ['lays-4', 1056, 652, 'Water'], ['lays-5', 1038, 676, 'Space'], ['lays-6', 1054, 638, 'Earth'], ['lays-7', 1038, 676, 'Assorted']] },
    { n: '05', kind: 'In-house identity', name: 'ALVEN Studio', tags: 'Monogram · Wordmark · Digital', pc: '#5fe0cd', cover: 'alven-1', fp: '40% 50%',
      line: 'Our own mark: a connected letterform built as one continuous shape, with a wide, calm wordmark that leaves room to breathe.',
      del: ['Monogram', 'Wordmark', 'App icon', 'Digital applications'], note: '',
      g: [['alven-1', 1340, 860, 'Monogram in glass'], ['alven-2', 778, 860, 'Laptop'], ['alven-3', 688, 908, 'App icon']] }
  ];
  var $ = function (id) { return document.getElementById(id); };
  var ws = $('ws'), deck = $('wsDeck');
  if (!ws || !deck) return;
  var N = WORK.length, RM = matchMedia('(prefers-reduced-motion: reduce)').matches, narrow = matchMedia('(max-width: 900px)');
  var st = ws.querySelector('.ws-st'), big = $('wsBig'), names = $('wsNames'), ticks = $('wsTicks');
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* build the cards (images wait in data-src until the section is near) */
  deck.innerHTML = WORK.map(function (w, i) {
    return '<button class="wc" type="button" data-p="' + i + '" style="--pc:' + w.pc + ';--fp:' + w.fp + '" aria-label="' + esc(w.name + ', ' + w.tags + '. Open the project') + '">' +
      '<span class="pl"></span><span class="ph"><img data-src="' + IMG + 'sm/' + w.cover + '.webp" alt="" decoding="async"></span></button>';
  }).join('');
  big.innerHTML = WORK.map(function (w) { return '<span>' + esc(w.name.replace(' · Five Elements', '')) + '</span>'; }).join('');
  names.innerHTML = WORK.map(function (w) { return '<h3>' + esc(w.name) + '</h3>'; }).join('');
  ticks.innerHTML = WORK.map(function () { return '<i></i>'; }).join('');
  var cards = [].slice.call(deck.children), bigs = [].slice.call(big.children), hs = [].slice.call(names.children), tk = [].slice.call(ticks.children);

  /* ---------- 1. hold and load ---------- */
  var loaded = 0, ready = false, intro = -1, ldT = $('wsLdT'), ldB = ws.querySelector('.ws-ld i b');
  function loadAll() {
    var done = 0, finish = function () { done++; loaded = done; ldT.textContent = 'Loading the work · ' + String(done).padStart(2, '0') + ' / ' + String(N).padStart(2, '0'); ldB.style.setProperty('--lp', done / N); if (done === N) setTimeout(go, 280); };
    cards.forEach(function (c) {
      var im = c.querySelector('img'); im.src = im.getAttribute('data-src');
      (im.decode ? im.decode() : Promise.resolve()).then(finish, finish);
    });
    setTimeout(function () { if (!ready) go(); }, 6000);   /* never hold longer than six seconds */
  }
  function go() { if (ready) return; ready = true; ws.classList.add('ready'); if (RM) { ws.classList.add('live'); return; } kick(); }
  var watch = function () { new IntersectionObserver(function (es, ob) { if (es[0].isIntersecting) { ob.disconnect(); loadAll(); } }, { rootMargin: '120% 0px' }).observe(ws); };
  if (document.readyState === 'complete') watch(); else addEventListener('load', watch, { once: true });   /* wait for the page to load first */

  /* ---------- 2 and 3. fan, then stream ---------- */
  var cl = function (v, a, b) { return Math.min(b, Math.max(a, v)); }, lerp = function (a, b, t) { return a + (b - a) * t; };
  var io3 = function (v) { return v < .5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2; }, o3 = function (v) { return 1 - Math.pow(1 - v, 3); };
  var cur = -1, mx = 0, my = 0, tmx = 0, tmy = 0, raf = 0, last = 0;
  function streamPose(d, vh) {
    var a = Math.abs(d);
    var ph = narrow.matches, o = cl(1 - (a - 1.05) / .55, 0, 1);
    if (ph && d > 0) o = cl(1 - (d - .45) / .4, 0, 1);   /* on a phone the next card stays clear of the project name */
    return { x: 0, y: d * vh * (ph ? .58 : .56), z: -Math.min(a, 2) * 260, rx: d > 0 ? Math.min(d, 1.5) * 56 : Math.max(d, -1.5) * 44, ry: 0, rz: d * -5, s: 1 - Math.min(a, 1.5) * .07, o: o };
  }
  function fanPose(k) {
    var c = k - (N - 1) / 2, w = narrow.matches ? 64 : 230;
    return { x: c * w, y: Math.abs(c) * 14, z: -Math.abs(c) * 140 + 60, rx: 6, ry: c * -16, rz: c * 2.5, s: .78, o: 1 };
  }
  function stackPose(k) { return { x: 0, y: 30, z: -k * 14 - 200, rx: 18, ry: 0, rz: (k - 2) * 3, s: .5, o: k === N - 1 ? 1 : .9 }; }
  function mix(a, b, t) { var r = {}; for (var k in a) r[k] = lerp(a[k], b[k], t); return r; }
  function css(p, k) { return 'translate3d(' + p.x.toFixed(1) + 'px,' + p.y.toFixed(1) + 'px,' + p.z.toFixed(1) + 'px) rotateX(' + p.rx.toFixed(2) + 'deg) rotateY(' + p.ry.toFixed(2) + 'deg) rotateZ(' + p.rz.toFixed(2) + 'deg) scale(' + p.s.toFixed(3) + ')'; }
  function setActive(i) {
    if (i === cur) return; var prev = cur; cur = i; var w = WORK[i];
    bigs.forEach(function (b, k) { b.className = k === i ? 'on' : (k < i ? 'up' : ''); });
    hs.forEach(function (h, k) { h.className = k === i ? 'on' : (k < i ? 'up' : ''); });
    tk.forEach(function (t, k) { t.className = k === i ? 'on' : ''; });
    $('wsN').textContent = w.n; $('wsK').textContent = w.kind + ' · ' + w.tags; $('wsL').textContent = w.line;
    st.style.setProperty('--pc', w.pc);
  }
  function frame(now) {
    raf = 0;
    var r = ws.getBoundingClientRect(), vh = innerHeight, span = Math.max(1, r.height - vh);
    var p = cl(-r.top / span, 0, 1);
    /* the first and last part of the scroll hold on the first and last project */
    var f = cl((p - .06) / .88, 0, 1) * (N - 1);
    setActive(Math.round(f));
    /* the fan plays once, when the stage is on screen and the covers are in */
    if (ready && intro < 0 && r.top < vh * .45 && r.bottom > vh * .6) intro = now;
    var fi = intro < 0 ? 0 : cl((now - intro) / 1500, 0, 1);
    tmx = lerp(tmx, mx, .08); tmy = lerp(tmy, my, .08);
    cards.forEach(function (c, k) {
      var s = streamPose(k - f, vh), pose;
      if (!ready || intro < 0) { pose = stackPose(k); pose.o = ready ? .0 : 0; }
      else pose = mix(stackPose(k), s, io3(cl((fi - k * .06) / .7, 0, 1)));   /* the collage above already burst open, so the covers rise straight into the stream */
      if (fi >= 1 && Math.abs(k - f) < .5) { pose.rx += tmy * -6; pose.ry += tmx * 8; }   /* the card in the middle leans toward the pointer */
      c.style.transform = css(pose, k); c.style.opacity = pose.o.toFixed(3);
      c.style.zIndex = String(100 - Math.round(Math.abs(k - f) * 10));
      c.tabIndex = Math.abs(k - f) < .5 ? 0 : -1;
    });
    if (fi >= .5 && !ws.classList.contains('live')) ws.classList.add('live');
    if ((intro >= 0 && fi < 1) || Math.abs(tmx - mx) > .002 || Math.abs(tmy - my) > .002) kick();
  }
  function kick() { if (!raf) raf = requestAnimationFrame(frame); }
  if (!RM) {
    addEventListener('scroll', kick, { passive: true }); addEventListener('resize', kick);
    st.addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse') return; mx = (e.clientX / innerWidth - .5) * 2; my = (e.clientY / innerHeight - .5) * 2; kick(); }, { passive: true });
    kick();
  } else { cards.forEach(function (c) { c.tabIndex = 0; }); setActive(0); }

  /* open a project: the card in the middle, or the button */
  cards.forEach(function (c, i) {
    c.addEventListener('click', function () {
      if (!RM && i !== cur) { scrollToProject(i); return; }   /* a card above or below first comes to the middle */
      view(i, c);
    });
  });
  $('wsGo').addEventListener('click', function () { view(Math.max(0, cur), this); });
  function scrollToProject(i) {
    var r = ws.getBoundingClientRect(), span = r.height - innerHeight, p = .06 + .88 * i / (N - 1);
    var y = scrollY + r.top + p * span;
    if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1.3, easing: function (k) { return 1 - Math.pow(1 - k, 4); } }); else scrollTo({ top: y, behavior: 'smooth' });
  }

  /* ---------- project viewer ---------- */
  var pv = $('pv'), vcur = 0, back = null;
  function fill(i) {
    var w = WORK[i]; vcur = i;
    $('pvK').textContent = w.n + ' · ' + w.kind; $('pvT').textContent = w.name; $('pvTg').textContent = w.tags; $('pvL').textContent = w.line;
    $('pvD').innerHTML = '<li><span>Deliverables</span><i>' + String(w.del.length).padStart(2, '0') + '</i></li>' + w.del.map(function (d, k) { return '<li><span>' + d + '</span><i>' + String(k + 1).padStart(2, '0') + '</i></li>'; }).join('');
    $('pvN').textContent = w.note; $('pvC').textContent = 'PROJECT ' + w.n + ' / 05';
    var g = $('pvG'); g.innerHTML = w.g.map(function (im, k) {
      return '<figure style="--j:' + k + '"><img src="' + IMG + im[0] + '.webp" width="' + im[1] + '" height="' + im[2] + '" alt="' + w.name + ': ' + im[3] + '" decoding="async"' + (k > 1 ? ' loading="lazy"' : '') + '><figcaption>' + String(k + 1).padStart(2, '0') + ' · ' + im[3] + '</figcaption></figure>';
    }).join('');
    g.scrollLeft = 0; pv.scrollTop = 0;
  }
  function view(i, from) {
    back = from || document.activeElement; fill(i);
    pv.classList.remove('on'); void pv.offsetWidth; pv.classList.add('on'); document.body.classList.add('pvon');
    setTimeout(function () { $('pvX').focus({ preventScroll: true }); }, 60);
  }
  function close() { pv.classList.remove('on'); document.body.classList.remove('pvon'); if (back && back.focus) back.focus({ preventScroll: true }); }
  function step(d) { var i = (vcur + d + WORK.length) % WORK.length; pv.classList.remove('on'); void pv.offsetWidth; fill(i); pv.classList.add('on'); }
  $('pvX').addEventListener('click', close);
  $('pvP').addEventListener('click', function () { step(-1); });
  $('pvF').addEventListener('click', function () { step(1); });
  addEventListener('keydown', function (e) {
    if (!pv.classList.contains('on')) return;
    if (e.key === 'Escape') close(); else if (e.key === 'ArrowRight') step(1); else if (e.key === 'ArrowLeft') step(-1);
    else if (e.key === 'Tab') { var f = [].slice.call(pv.querySelectorAll('button')), a = f.indexOf(document.activeElement); if (e.shiftKey && a <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && a === f.length - 1) { e.preventDefault(); f[0].focus(); } }
  });
  /* the wheel scrolls the gallery sideways on a laptop */
  $('pvG').addEventListener('wheel', function (e) { if (narrow.matches || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; e.preventDefault(); this.scrollLeft += e.deltaY; }, { passive: false });
})();
