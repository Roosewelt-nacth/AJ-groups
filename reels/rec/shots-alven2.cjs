// Alven page check at more sizes and in light theme: the work stream mid-scroll, services, contact; reports errors and sideways scroll
const puppeteer = require('./node_modules/puppeteer-core');
const out = process.argv[2] || '.';
(async () => {
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--hide-scrollbars'] });
  for (const [nm, w, h, mob, light] of [['1024', 1024, 768, false, false], ['768', 768, 1024, true, false], ['360', 360, 640, true, false], ['1440L', 1440, 900, false, true]]) {
    const p = await b.newPage(); await p.setViewport({ width: w, height: h, deviceScaleFactor: 1, isMobile: mob, hasTouch: mob });
    const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    if (light) await p.evaluateOnNewDocument(() => { try { localStorage.setItem('alven-theme', 'light'); } catch (e) {} });
    await p.goto('http://localhost:5173/alven/?preview', { waitUntil: 'networkidle2' });
    if (light) await p.evaluate(() => { const t = document.getElementById('theme'); if (document.documentElement.dataset.theme !== 'light' && t) t.click(); });
    const top = await p.evaluate(() => { const r = document.getElementById('ws').getBoundingClientRect(); return { top: r.top + scrollY, h: r.height }; });
    await p.evaluate(y => scrollTo(0, y), top.top); await new Promise(r => setTimeout(r, 3200));
    await p.evaluate(y => scrollTo(0, y), top.top + (top.h - h) * .45); await new Promise(r => setTimeout(r, 1100));
    await p.screenshot({ path: `${out}/x-${nm}-work.jpg`, type: 'jpeg', quality: 78 });
    for (const id of ['services', 'contact']) { await p.evaluate(id => document.getElementById(id).scrollIntoView(), id); await new Promise(r => setTimeout(r, 1200)); await p.screenshot({ path: `${out}/x-${nm}-${id}.jpg`, type: 'jpeg', quality: 78 }); }
    const side = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    const txt = await p.evaluate(() => { const t = document.body.innerText; return { brackets: (t.match(/\[[^\]]*\]/g) || []).slice(0, 5), website: /website/i.test(t), leena: /leena/i.test(t) }; });
    console.log(nm, 'errors:', errs.length ? errs.join(' | ') : 'none', '| sideways px:', side, '| text:', JSON.stringify(txt));
    await p.close();
  }
  await b.close();
})().catch(e => { console.error('FAILED', e.message); process.exit(1); });
