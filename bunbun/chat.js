/* "Ask Monisha": the Bun Bun mark and a tap-to-choose order chat that ends in one WhatsApp message.
   Reads the menu, sizes and number from BUNBUN (bunbun/box.js). No libraries, no server. */
(() => {
  const B = window.BUNBUN || (typeof BUNBUN !== 'undefined' ? BUNBUN : null); if (!B) return;
  const root = document.documentElement, season = root.classList.contains('season');
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const wait = (ms) => new Promise((r) => setTimeout(r, RM ? 0 : ms));

  /* the Bun Bun mark stands in for a face */
  const face = () => '<i class="am-mk" aria-hidden="true"></i>';

  /* ---------- markup ---------- */
  const L = document.createElement('button'); L.className = 'am-launch'; L.type = 'button'; L.setAttribute('aria-label', 'Ask Monisha about an order');
  L.innerHTML = `<span class="am-tip">Hi! Planning a treat? Ask me</span><span style="position:relative"><span class="am-face">${face()}</span><span class="dot"></span></span>`;
  const P = document.createElement('section'); P.className = 'am-panel'; P.setAttribute('role', 'dialog'); P.setAttribute('aria-label', 'Ask Monisha'); P.setAttribute('data-lenis-prevent', '');
  P.innerHTML = `<header class="am-head"><span class="am-face">${face()}</span><span><b>Bun Bun Cafe</b><small>Monisha replies on WhatsApp</small></span><button class="am-x" type="button" aria-label="Close">&times;</button></header>
    <div class="am-log" aria-live="polite"></div><div class="am-act"></div>`;
  document.body.append(L, P);
  const log = P.querySelector('.am-log'), act = P.querySelector('.am-act'), heads = [L, P.querySelector('.am-head')];
  const mood = (c, ms) => { heads.forEach((h) => h.classList.add(c)); if (ms) setTimeout(() => heads.forEach((h) => h.classList.remove(c)), ms); };
  const calm = (c) => heads.forEach((h) => h.classList.remove(c));

  /* ---------- chat helpers ---------- */
  const down = () => { log.scrollTop = log.scrollHeight; };
  async function say(text, cls = 'her') {
    const t = document.createElement('div'); t.className = 'am-typing'; t.innerHTML = '<i></i><i></i><i></i>'; log.append(t); down();
    mood('talk'); await wait(Math.min(420 + text.length * 9, 1100)); t.remove();
    const b = document.createElement('div'); b.className = 'am-b ' + cls; b.textContent = text; log.append(b); down();
    await wait(240); calm('talk');
  }
  const me = (text) => { const b = document.createElement('div'); b.className = 'am-b me'; b.textContent = text; log.append(b); down(); mood('nod', 650); };
  const clear = () => { act.innerHTML = ''; };
  const chip = (label, on, cls = '') => { const c = document.createElement('button'); c.type = 'button'; c.className = 'am-c ' + cls; c.textContent = label; c.onclick = on; act.append(c); return c; };
  const pick = (opts) => new Promise((res) => { clear(); opts.forEach((o) => chip(o, () => { clear(); me(o); res(o); })); });
  const many = (opts, go = 'Continue') => new Promise((res) => { clear(); const s = new Set();
    opts.forEach((o) => { const c = chip(o, () => { s.has(o) ? s.delete(o) : s.add(o); c.setAttribute('aria-pressed', s.has(o)); g.disabled = !s.size; }); c.setAttribute('aria-pressed', 'false'); });
    const g = chip(go, () => { const v = [...s]; clear(); me(v.join(', ')); res(v); }, 'go'); g.disabled = true; });

  /* ---------- the order ---------- */
  const order = { occasion: '', lines: [], date: '', note: '' };
  const days = B.noticeDays || 2;
  const fmt = (d) => d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
  const earliest = () => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + days); return d; };

  async function treats() {
    const menu = B.cats.filter((c) => c.items && c.items.length).map((c) => c.name);
    if (season && B.plum) menu.push('Christmas Plum Cake');
    await say('What would you like me to bake?');
    const cat = await pick(menu);
    if (cat === 'Christmas Plum Cake') {
      await say('Lovely choice for Christmas. Which kind?');
      const t = await pick(B.plum.types.map((x) => x.label));
      await say('And the size?'); const s = await pick(B.plum.sizes);
      order.lines.push(`${B.plum.types.find((x) => x.label === t).item} (${s})`);
    } else {
      const c = B.cats.find((x) => x.name === cat);
      await say(cat === 'Cakes' ? 'Which flavour? You can pick more than one.' : `Which ${cat.toLowerCase()} would you like? Pick as many as you like.`);
      const f = await many(c.items);
      let extra = '';
      if (cat === 'Cakes') { await say('What size cake?'); extra = ' · ' + await pick(['Half kg', '1 kg', 'Bigger, let\'s talk']); }
      else { await say('Roughly how many?'); extra = ' · ' + await pick(['A few to try', 'Box for family', 'Party, let\'s talk']); }
      order.lines.push(cat + ': ' + f.join(', ') + extra);
    }
    await say('Anything else for this order?');
    if (await pick(['Add another treat', 'That\'s all']) === 'Add another treat') return treats();
  }

  async function when() {
    const e = earliest();
    await say(`When do you need it? I bake everything fresh, so the earliest I can do is ${fmt(e)}.`);
    const opts = [0, 1, 4].map((n) => { const d = new Date(e); d.setDate(d.getDate() + n); return fmt(d); });
    return new Promise((res) => { clear();
      opts.forEach((o) => chip(o, () => { clear(); me(o); res(o); }));
      const row = document.createElement('div'); row.className = 'am-row';
      const i = document.createElement('input'); i.type = 'date'; i.className = 'am-in'; i.min = e.toISOString().slice(0, 10); i.setAttribute('aria-label', 'Pick another date');
      const ok = document.createElement('button'); ok.type = 'button'; ok.className = 'am-c go'; ok.textContent = 'Use this date'; ok.disabled = true;
      i.oninput = () => { ok.disabled = !i.value || i.value < i.min; };
      ok.onclick = () => { const v = fmt(new Date(i.value + 'T00:00')); clear(); me(v); res(v); };
      row.append(i, ok); act.append(row); });
  }

  const note = () => new Promise((res) => { clear();
    const row = document.createElement('div'); row.className = 'am-row';
    const t = document.createElement('textarea'); t.className = 'am-in'; t.rows = 2; t.maxLength = 240; t.placeholder = 'e.g. "Happy 30th Priya", eggless, less sweet';
    const ok = document.createElement('button'); ok.type = 'button'; ok.className = 'am-c go'; ok.textContent = 'Add';
    ok.onclick = () => { const v = t.value.trim(); clear(); if (v) me(v); res(v); };
    row.append(t, ok); act.append(row); chip('No note', () => { clear(); me('No note'); res(''); }); setTimeout(() => t.focus({ preventScroll: true }), 50); });

  function message() {
    return ['Hi Monisha! I would like to order from Bun Bun Cafe.', '', 'Occasion: ' + order.occasion]
      .concat(order.lines.map((l) => '• ' + l), ['Date needed: ' + order.date], order.note ? ['Note: ' + order.note] : [], ['', `(I know orders need ${days} days' notice)`]).join('\n');
  }

  async function run() {
    log.innerHTML = ''; Object.assign(order, { occasion: '', lines: [], date: '', note: '' });
    mood('wave', 1700);
    await say('Hi, I\'m Monisha, the baker behind Bun Bun Cafe.');
    await say('Tell me what you\'re planning and I\'ll put your order together. You send it to me on WhatsApp and I\'ll confirm the details there.');
    await say('What are we celebrating?');
    order.occasion = await pick(['Birthday', 'Anniversary', 'A celebration', 'Just because'].concat(season ? ['Christmas'] : []));
    await say(order.occasion === 'Just because' ? 'The best reason of all.' : 'How lovely!');
    await treats();
    order.date = await when();
    await say('Any message on the cake, or something I should know? Allergies, eggless, less sweet…');
    order.note = await note();
    await say('Here\'s your order. Tap below and it opens WhatsApp with everything written for you.');
    const s = document.createElement('div'); s.className = 'am-b sum her'; s.textContent = message().split('\n').slice(2, -2).join('\n'); log.append(s); down();
    clear();
    const a = document.createElement('a'); a.className = 'am-wa'; a.target = '_blank'; a.rel = 'noopener';
    a.href = 'https://wa.me/' + B.whatsapp + '?text=' + encodeURIComponent(message());
    a.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>Send to Monisha on WhatsApp';
    act.append(a); chip('Start again', run);
    const n = document.createElement('p'); n.className = 'am-note'; n.textContent = 'Nothing is ordered until Monisha confirms on WhatsApp.'; act.append(n);
  }

  /* ---------- open / close ---------- */
  let started = false, opener = null;
  const open = () => { opener = document.activeElement; root.classList.add('am-open'); P.querySelector('.am-x').focus({ preventScroll: true }); if (!started) { started = true; run(); } };
  const close = () => { root.classList.remove('am-open'); if (opener && opener.focus) opener.focus({ preventScroll: true }); };
  L.addEventListener('click', open); P.querySelector('.am-x').addEventListener('click', close);
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && root.classList.contains('am-open')) close(); });

  /* a gentle hello once the visitor has looked around a little */
  setTimeout(() => { if (started) return; L.querySelector('.am-tip').classList.add('on'); mood('wave', 1700); setTimeout(() => L.querySelector('.am-tip').classList.remove('on'), 6000); }, 4000);
})();
