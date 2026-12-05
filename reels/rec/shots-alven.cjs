// Screenshots of the Alven work stream at several scroll points, laptop and phone. Needs the repo on http://localhost:5173/
const puppeteer = require('./node_modules/puppeteer-core');
const out = process.argv[2] || '.';
(async () => {
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--hide-scrollbars'] });
  for (const [nm, w, h, mob] of [['lap', 1440, 900, false], ['phone', 390, 844, true]]) {
    const p = await b.newPage(); await p.setViewport({ width: w, height: h, deviceScaleFactor: 1, isMobile: mob, hasTouch: mob });
    const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await p.goto('http://localhost:5173/alven/?preview', { waitUntil: 'networkidle2' });
    const top = await p.evaluate(() => { const r = document.getElementById('ws').getBoundingClientRect(); return { top: r.top + scrollY, h: r.height }; });
    const span = top.h - h;
    // approach: just before the stage pins, wait for load + fan
    await p.evaluate(y => scrollTo(0, y), top.top - h * .3); await new Promise(r => setTimeout(r, 400));
    await p.evaluate(y => scrollTo(0, y), top.top);
    await p.waitForFunction(() => document.getElementById('ws').classList.contains('ready'), { timeout: 8000 });
    for (const ms of [250, 700, 1250, 1800]) { await new Promise(r => setTimeout(r, ms === 250 ? 250 : 500)); await p.screenshot({ path: `${out}/fan-${nm}-${ms}.jpg`, type: 'jpeg', quality: 80 }); }
    await new Promise(r => setTimeout(r, 1200));
    await p.screenshot({ path: `${out}/ws-${nm}-b-first.jpg`, type: 'jpeg', quality: 80 });
    for (const [k, pr] of [['c', .2], ['d', .335], ['e', .6], ['f', 1]]) {
      await p.evaluate(y => scrollTo(0, y), top.top + span * pr); await new Promise(r => setTimeout(r, 1000));
      await p.screenshot({ path: `${out}/ws-${nm}-${k}.jpg`, type: 'jpeg', quality: 80 });
    }
    console.log(nm, 'errors:', errs.length ? errs.join(' | ') : 'none');
    await p.close();
  }
  await b.close();
})().catch(e => { console.error('FAILED', e.message); process.exit(1); });
