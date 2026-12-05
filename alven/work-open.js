/* Alven Studio, selected work, first half (after the portfolio reference video):
   1. Collage: when the section arrives, one cover sharpens in the middle, the covers fan out as a deck turned edge-on,
      then burst into a layered collage. Click or tap it to shuffle: it folds back into one card and bursts again
      with the next cover in front. The collage leans with the pointer.
   2. Title: scrolling lifts the collage away (deeper cards faster), and the title sharpens in under it while a
      hairline ruler draws out from the centre.
   3. The studio: three cards rise in. A dot grid lights up under the pointer, a project seen through fluted glass
      clears on hover, and a viewfinder follows the pointer over the mark.
   Reduced motion: everything shows still. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches, narrow = matchMedia('(max-width: 900px)');
  var IMG = '../assets/alven/work/';
  var LITE = narrow.matches || matchMedia('(pointer: coarse)').matches;   /* phones and touch screens skip the heavier blur */
  var cl = function (v, a, b) { return Math.min(b, Math.max(a, v)); }, lerp = function (a, b, t) { return a + (b - a) * t; };
  var io3 = function (v) { return v < .5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2; }, o3 = function (v) { return 1 - Math.pow(1 - v, 3); };
  var seg = function (v, a, b) { return cl((v - a) / (b - a), 0, 1); };

  /* ---------- 1 and 2. the collage and the title ---------- */
  var wo = $('wo'), box = $('woCl');
  if (wo && box) (function () {
    /* slots in units of S (set in CSS): x, y from the centre, width, height, depth, image, focus */
    var SL = [
      [0, 0, 1.05, 1.2, 40, 'fullhouse-1', '46% 55%'],
      [-.86, -.05, .62, .7, -60, 'glavik-1', '50% 45%'],
      [.08, -.76, .64, .36, -120, 'bunbun-2', '50% 50%'],
      [.8, -.46, .6, .46, -90, 'bunbun-1', '32% 50%'],
      [.72, .2, .72, .72, 90, 'glavik-4', '50% 50%'],
      [-.52, .66, .74, .58, 110, 'alven-1', '40% 50%'],
      [.3, .76, .42, .36, 140, 'glavik-3', '50% 30%'],
      [-.7, -.7, .38, .38, -150, 'fullhouse-3', '50% 50%'],
      [1.16, .64, .46, .34, -40, 'bunbun-4', '50% 50%']
    ];
    var N = SL.length;
    box.innerHTML = SL.map(function (s) {
      return '<figure class="wo-c" tabindex="0" role="button" data-k="' + s[5] + '" aria-label="Open the project" style="--w:' + s[2] + ';--h:' + s[3] + '"><img data-src="' + IMG + 'sm/' + s[5] + '.webp" alt="" decoding="async" style="object-position:' + s[6] + '"></figure>';
    }).join('');
    var cards = [].slice.call(box.children), hero = $('woHero'), ru = $('woRu'), hint = $('woHint');
    hint.textContent = matchMedia('(hover: hover)').matches ? 'Click a frame for the details' : 'Tap a frame for the details';

    var offDone = false, S = 1, lead = 0, ready = false, t0 = -1, seq = null, mx = 0, my = 0, tmx = 0, tmy = 0, raf = 0;
    if (RM) {   /* still: the collage laid out flat, the title under it */
      cards.forEach(function (c) { var im = c.querySelector('img'); im.src = im.getAttribute('data-src'); });
      measure(); place(slot, 0, 0, 0); hero.classList.add('on'); hero.style.opacity = 1;
      addEventListener('resize', function () { measure(); place(slot, 0, 0, 0); }); return;
    }
    function measure() { S = parseFloat(getComputedStyle(cards[0]).width) / SL[0][2] || 300; }
    function rank(i) { return (i - lead + N) % N; }
    function uni(i) { return 1.05 / SL[i][2]; }           /* scale that gives every card the same width in the deck */
    function single(i, blur) { var r = rank(i); return { x: 0, y: 0, z: -r * 6, ry: 0, rz: 0, s: uni(i) * (blur ? .78 : .92), o: r === 0 ? (blur ? 0 : 1) : 0, b: blur ? 16 : 0 }; }
    function deck(i) { var r = rank(i); return { x: (r - (N - 1) / 2) * .11 * S, y: 0, z: -r * 24, ry: -70, rz: 0, s: uni(i) * .82, o: 1, b: 0 }; }
    function slot(i) { var s = SL[i]; return { x: s[0] * S, y: s[1] * S, z: s[4], ry: 0, rz: (i % 2 ? 1 : -1) * .6, s: 1, o: 1, b: 0 }; }
    function mix(a, b, t) { var r = {}; for (var k in a) r[k] = lerp(a[k], b[k], t); return r; }
    var POSE = { blur: function (i) { return single(i, true); }, single: function (i) { return single(i, false); }, deck: deck, slot: slot };
    /* a sequence of steps: [from, to, duration in ms, stagger per card in ms] */
    var INTRO = [['blur', 'single', 750, 0], ['single', 'single', 250, 0], ['single', 'deck', 800, 25], ['deck', 'slot', 1000, 45]];
    var FOLD = [['slot', 'deck', 650, 25], ['deck', 'single', 450, 15], ['single', 'single', 220, 0], ['single', 'deck', 600, 20], ['deck', 'slot', 900, 40]];
    function seqPose(i, el) {
      for (var k = 0; k < seq.length; k++) {
        var st = seq[k], d = st[2] + st[3] * (N - 1);
        if (el < d || k === seq.length - 1) {
          var lt = cl((el - st[3] * rank(i)) / st[2], 0, 1);
          return mix(POSE[st[0]](i), POSE[st[1]](i), io3(lt));
        }
        el -= d;
      }
    }
    function seqLen(s) { return s.reduce(function (a, st) { return a + st[2] + st[3] * (N - 1); }, 0); }
    function play(s, now) { seq = s; t0 = now; kick(); }
    function place(get, exit, now, idle) {
      cards.forEach(function (c, i) {
        var p = get(i), d = (SL[i][4] + 160) / 300;           /* deeper cards (closer) leave faster */
        var fy = idle ? Math.sin(now / 1400 + i * 1.7) * 5 : 0;
        var px = tmx * (SL[i][4] + 150) * .05 * idle, py = tmy * (SL[i][4] + 150) * .035 * idle;
        var y = p.y + fy + py - exit * innerHeight * (.75 + d * .55);
        c.style.transform = 'translate3d(' + (p.x + px).toFixed(1) + 'px,' + y.toFixed(1) + 'px,' + p.z.toFixed(1) + 'px) rotateY(' + (p.ry + tmx * 5 * idle).toFixed(2) + 'deg) rotateX(' + (-tmy * 4 * idle).toFixed(2) + 'deg) rotateZ(' + p.rz.toFixed(2) + 'deg) scale(' + p.s.toFixed(3) + ')';
        c.style.opacity = (p.o * (1 - seg(exit, .55, 1))).toFixed(3);
        var b = p.b + (LITE ? 0 : exit * 6);
        c.style.filter = b > .3 ? 'blur(' + b.toFixed(1) + 'px)' : 'none';
        c.style.zIndex = String(seq && seq !== INTRO && t0 >= 0 ? 200 - rank(i) : 200 + SL[i][4]);
      });
    }
    function frame(now) {
      raf = 0;
      var r = wo.getBoundingClientRect(), vh = innerHeight, span = Math.max(1, r.height - vh), p = cl(-r.top / span, 0, 1);
      /* off screen: one last update to settle, then nothing until it comes back (the rest of the page scrolls for free) */
      var vis = r.bottom > -vh * .1 && r.top < vh * 1.1;
      if (!vis && offDone && (t0 < 0 || now - t0 > seqLen(seq))) return;
      offDone = !vis;
      /* the opening plays once the stage is on screen and the covers are in; scrolling on fast skips it */
      if (ready && t0 < 0 && r.top < vh * .35 && r.bottom > vh * .5) play(INTRO, now);
      var el = t0 < 0 ? 0 : now - t0, done = t0 >= 0 && el >= seqLen(seq);
      if (t0 >= 0 && seq === INTRO && p > .2) { t0 = now - seqLen(INTRO); el = seqLen(INTRO); done = true; }
      tmx = lerp(tmx, mx, .07); tmy = lerp(tmy, my, .07);
      var exit = io3(seg(p, .06, .62));
      if (t0 < 0) place(function (i) { return single(i, true); }, exit, now, 0);
      else place(function (i) { return done ? slot(i) : seqPose(i, el); }, exit, now, done && !LITE ? 1 : 0);   /* the idle float and lean are for laptops */
      /* the title sharpens in under the collage, the ruler draws out from the centre */
      var h = o3(seg(p, .26, .5)), hb = LITE ? 0 : (1 - h) * 12;   /* phones: fade and rise only, no blur */
      hero.style.opacity = h.toFixed(3); hero.style.filter = hb > .3 ? 'blur(' + hb.toFixed(1) + 'px)' : 'none';
      hero.style.transform = 'translate(-50%,calc(-50% + ' + ((1 - h) * 50).toFixed(1) + 'px))';
      hero.classList.toggle('on', h > .6);
      ru.style.setProperty('--r', io3(seg(p, .4, .7)).toFixed(3));
      hint.classList.toggle('on', done && p < .04);
      /* keep drawing while something moves: a sequence, the float on screen, or the pointer lean settling */
      var onScreen = r.bottom > 0 && r.top < vh;
      if (onScreen && ((t0 >= 0 && !done) || (done && exit < 1 && !LITE))) kick();   /* on phones it only redraws when scrolled */
    }
    function kick() { if (!raf) raf = requestAnimationFrame(frame); }
    function shuffle() {
      if (t0 < 0 || seq === null) return;
      var now = performance.now(); if (now - t0 < seqLen(seq)) return;   /* let a running shuffle finish */
      var r = wo.getBoundingClientRect(); if (-r.top / Math.max(1, r.height - innerHeight) > .05) return;
      /* the next cover takes the front when the deck is folded */
      seq = FOLD.slice(); var fold = FOLD[0][2] + FOLD[0][3] * (N - 1) + FOLD[1][2] + FOLD[1][3] * (N - 1);
      t0 = now; kick(); setTimeout(function () { lead = (lead + 1) % N; }, fold - 80);
    }
    /* a click on a frame opens that project; a click between frames shuffles the deck */
    var openFrame = function (f) { if (f && window.AlvenWork) window.AlvenWork.open(f.getAttribute('data-k'), f); };
    box.addEventListener('click', function (e) { var f = e.target.closest('.wo-c'); if (f) openFrame(f); else shuffle(); });
    box.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { var f = e.target.closest('.wo-c'); if (f) { e.preventDefault(); openFrame(f); } } });
    wo.addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse') return; mx = (e.clientX / innerWidth - .5) * 2; my = (e.clientY / innerHeight - .5) * 2; kick(); }, { passive: true });
    addEventListener('scroll', kick, { passive: true });
    addEventListener('resize', function () { measure(); kick(); });
    /* load the covers once the page itself has loaded and the section is within a screen, so they never compete with the first view */
    var watch = function () { new IntersectionObserver(function (es, ob) {
      if (!es[0].isIntersecting) return; ob.disconnect();
      var n = 0, fin = function () { if (++n === N) { measure(); ready = true; kick(); } };
      cards.forEach(function (c) { var im = c.querySelector('img'); im.src = im.getAttribute('data-src'); (im.decode ? im.decode() : Promise.resolve()).then(fin, fin); });
      setTimeout(function () { if (!ready) { measure(); ready = true; kick(); } }, 5000);
    }, { rootMargin: '90% 0px' }).observe(wo); };
    if (document.readyState === 'complete') watch(); else addEventListener('load', watch, { once: true });
    measure(); kick();
  })();
  /* ---------- 3. the studio cards ---------- */
  var wb = $('wb');
  if (!wb) return;
  [].forEach.call(wb.querySelectorAll('.wb-c'), function (c, i) { c.style.setProperty('--d', (i * .12) + 's'); });
  new IntersectionObserver(function (es, ob) { if (es[0].isIntersecting) { wb.classList.add('in'); ob.disconnect(); } }, { threshold: .2 }).observe(wb);

  /* the project seen through fluted glass */
  var rib = $('wbRib');
  if (rib) {
    var R = 14, html = '';
    for (var k = 0; k < R; k++) {
      var base = k / (R - 1) * 100, off = (k % 2 ? 1 : -1) * 3 + Math.sin(k * 1.3) * 3;
      html += '<span style="--img:url(' + IMG + 'sm/glavik-1.webp);--bs:' + (R * 100) + '%;--bx:' + cl(base + off, 0, 100).toFixed(2) + '%;--bc:' + base.toFixed(2) + '%"></span>';
    }
    rib.innerHTML = html;
    var ph = $('wbPh');
    ph.addEventListener('pointerenter', function () { ph.classList.add('clear'); }); ph.addEventListener('pointerleave', function () { ph.classList.remove('clear'); });
  }

  /* the viewfinder over the mark */
  var vf = $('wbVf');
  if (vf && !RM) {
    var hov = false;
    vf.addEventListener('pointermove', function (e) { var r = vf.getBoundingClientRect(); hov = true; vf.style.setProperty('--fx', cl((e.clientX - r.left) / r.width * 100, 22, 78) + '%'); vf.style.setProperty('--fy', cl((e.clientY - r.top) / r.height * 100, 20, 64) + '%'); });
    vf.addEventListener('pointerleave', function () { hov = false; });
    setInterval(function () { if (hov || !wb.classList.contains('in')) return; vf.style.setProperty('--fx', (30 + Math.random() * 40) + '%'); vf.style.setProperty('--fy', (26 + Math.random() * 30) + '%'); }, 2200);
  }

  /* the dot grid that lights under the pointer, and drifts by itself when nobody points */
  var cv = $('wbDots');
  if (cv) {
    var g = cv.getContext('2d'), dots = [], W = 0, H = 0, dpr = 1, px = -999, py = -999, inside = false, vis = false, raf2 = 0;
    var build = function () {
      dpr = LITE ? 1 : Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; dots = [];
      var sp = cl(W / 11, 20, 30), rh = sp * .87;
      for (var row = 0, y = sp * .6; y < H - sp * .3; y += rh, row++)
        for (var x = sp * .6 + (row % 2) * sp / 2; x < W - sp * .3; x += sp) dots.push({ x: x, y: y, v: 0, r: sp * .36 });
    };
    /* the colours follow the page palette; read them twice a second, never every frame (reading styles forces a recalculation) */
    var C = ['#5fe0cd', 'rgba(238,246,243,.16)'], cAt = -1e9, last = 0;
    var col = function (now) { if (now - cAt > 500) { cAt = now; var s = getComputedStyle(document.documentElement); C = [s.getPropertyValue('--teal').trim() || C[0], s.getPropertyValue('--line').trim() || C[1]]; } return C; };
    var draw = function (now) {
      raf2 = 0; if (!vis) return;
      if (LITE && now - last < 30) { raf2 = requestAnimationFrame(draw); return; }   /* 30 fps is plenty for the glow on phones */
      last = now;
      var c = col(now), lx = px, ly = py;
      if (!inside && !RM) { lx = W * (.5 + .36 * Math.sin(now / 1900)); ly = H * (.5 + .32 * Math.sin(now / 1300 + 1)); }
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
      /* every dot in one path and one fill; only the lit ones are drawn again on top */
      g.beginPath(); g.fillStyle = c[1]; g.globalAlpha = 1;
      dots.forEach(function (d) { g.moveTo(d.x + d.r, d.y); g.arc(d.x, d.y, d.r, 0, 6.2832); });
      g.fill(); g.fillStyle = c[0];
      dots.forEach(function (d) {
        var dx = d.x - lx, dy = d.y - ly, hit = cl(1 - Math.sqrt(dx * dx + dy * dy) / (inside ? 70 : 56), 0, 1);
        d.v = Math.max(hit, d.v * .94);
        if (d.v > .02) { g.globalAlpha = d.v; g.beginPath(); g.arc(d.x, d.y, d.r, 0, 6.2832); g.fill(); }
      });
      g.globalAlpha = 1;
      if (!RM) raf2 = requestAnimationFrame(draw);
    };
    var host = cv.parentElement;
    host.addEventListener('pointermove', function (e) { var r = cv.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; inside = true; });
    host.addEventListener('pointerleave', function () { inside = false; });
    new IntersectionObserver(function (es) { vis = es[0].isIntersecting; if (vis && !raf2) { if (!dots.length) build(); raf2 = requestAnimationFrame(draw); } }).observe(cv);
    addEventListener('resize', function () { build(); });
  }
})();
