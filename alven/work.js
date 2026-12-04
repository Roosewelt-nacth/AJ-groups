/* Alven Studio, selected work: five folders that open on hover (or a first tap on a phone),
   and a project viewer with the full set of images. Content comes from the ALVEN Studio portfolio deck (2026). */
(function () {
  'use strict';
  var IMG = '../assets/alven/work/';
  var WORK = [
    { n: '01', kind: 'Client work', name: 'Full House', tags: 'Brand identity · Stationery',
      line: 'A bold FH monogram in a high-contrast serif, carried across stationery, staff ID and digital touchpoints in a confident black-and-yellow system.',
      del: ['Monogram & wordmark', 'Business cards', 'Staff ID card', 'App icon'], note: 'Personal details blurred for privacy.',
      g: [['fullhouse-1', 1600, 1495, 'Business cards'], ['fullhouse-2', 648, 1059, 'Staff ID card'], ['fullhouse-3', 1388, 1388, 'App icon']] },
    { n: '02', kind: 'Client work', name: 'Glavik Living', tags: 'Brand identity · Digital',
      line: 'A monogram that folds the G and L of Glavik Living into the silhouette of a chair: calm, warm and crafted, like the furniture it signs.',
      del: ['Logo & wordmark', 'Signage', 'Web interface', 'Packaging', 'Brand line'], note: '',
      g: [['glavik-1', 1426, 1572, 'The mark in place'], ['glavik-2', 760, 1268, 'Stationery'], ['glavik-3', 996, 1268, 'Web interface'], ['glavik-4', 1382, 1268, 'Product mark'], ['glavik-5', 1288, 1248, 'Signage'], ['glavik-6', 1110, 1248, 'Brand line'], ['glavik-7', 722, 1248, 'Full board']] },
    { n: '03', kind: 'Client work', name: 'Bun Bun Bakes', tags: 'Brand identity · Print',
      line: 'A fine-line monogram for a bakery, paired with an elegant serif and a cream-and-cocoa palette that feels as soft as the bakes.',
      del: ['Logo & wordmark', 'Colour palette', 'Business cards', 'Seal', 'Tags'], note: '',
      g: [['bunbun-1', 1600, 1196, 'Logo'], ['bunbun-2', 1600, 1125, 'Business cards'], ['bunbun-3', 1492, 1188, 'Palette'], ['bunbun-4', 1600, 977, 'Seal'], ['bunbun-5', 1486, 1048, 'Tags']] },
    { n: '04', kind: 'Self-initiated concept', name: 'Lay’s · Five Elements', tags: 'Packaging concept',
      line: 'Five elements of nature, Air, Fire, Space, Earth and Water, stand for five Lay’s flavours, then unite in one assorted pack. Illustration and texture speak to children and teens.',
      del: ['Air · Fire · Space', 'Earth · Water', 'Assorted pack'], note: 'Unofficial concept, not affiliated with Lay’s.',
      g: [['lays-1', 1600, 1036, 'The range'], ['lays-2', 1054, 674, 'Air'], ['lays-3', 906, 676, 'Fire'], ['lays-4', 1056, 652, 'Water'], ['lays-5', 1038, 676, 'Space'], ['lays-6', 1054, 638, 'Earth'], ['lays-7', 1038, 676, 'Assorted']] },
    { n: '05', kind: 'In-house identity', name: 'ALVEN Studio', tags: 'Monogram · Wordmark · Digital',
      line: 'Our own mark: a connected letterform built as one continuous shape, with a wide, calm wordmark that leaves room to breathe.',
      del: ['Monogram', 'Wordmark', 'App icon', 'Digital applications'], note: '',
      g: [['alven-1', 1340, 860, 'Monogram in glass'], ['alven-2', 778, 860, 'Laptop'], ['alven-3', 688, 908, 'App icon']] }
  ];
  var $ = function (id) { return document.getElementById(id); };
  var arch = $('arch'), folds = [].slice.call(document.querySelectorAll('.fold')), rd = $('rdN');
  if (!arch || !folds.length) return;
  var touch = matchMedia('(hover: none)').matches, narrow = matchMedia('(max-width: 760px)');
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* reveal when the archive comes into view */
  var seen = false;
  new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting && !seen) { seen = true; arch.classList.add('in'); if (narrow.matches || touch) setTimeout(function () { if (!arch.querySelector('.fold.on')) open(0); }, RM ? 0 : 1100); }
    });
  }, { threshold: .18 }).observe(arch);

  function open(i) {
    folds.forEach(function (f, k) { f.classList.toggle('on', k === i); f.setAttribute('aria-expanded', k === i ? 'true' : 'false'); });
    if (rd) rd.textContent = i < 0 ? '00' : WORK[i].n;
  }
  folds.forEach(function (f, i) {
    f.setAttribute('aria-expanded', 'false');
    if (!touch) {
      f.addEventListener('pointerenter', function () { open(i); });
      f.addEventListener('focus', function () { open(i); });
    }
    f.addEventListener('click', function () {
      if ((touch || narrow.matches) && !f.classList.contains('on')) { open(i); return; }
      view(i, f);
    });
  });
  if (!touch) arch.querySelector('.folds').addEventListener('pointerleave', function () { if (!arch.contains(document.activeElement)) open(-1); });

  /* a little depth: the open strip's picture leans away from the pointer */
  if (!touch && !RM) arch.addEventListener('pointermove', function (e) {
    folds.forEach(function (f) { var r = f.getBoundingClientRect(), dx = (e.clientX - (r.left + r.width / 2)) / Math.max(1, r.width); f.style.setProperty('--px', (Math.max(-1, Math.min(1, dx)) * -12).toFixed(1) + 'px'); });
  }, { passive: true });

  /* ---------- project viewer ---------- */
  var pv = $('pv'), cur = 0, back = null;
  function fill(i) {
    var w = WORK[i]; cur = i;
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
  function step(d) { var i = (cur + d + WORK.length) % WORK.length; pv.classList.remove('on'); void pv.offsetWidth; fill(i); pv.classList.add('on'); }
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
