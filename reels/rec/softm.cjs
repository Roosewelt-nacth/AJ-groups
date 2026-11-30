// Phone audit of the software page: layout, tap sizes, swipe, command panel, slow-phone speed.
const puppeteer = require('./node_modules/puppeteer-core');
const [url, out] = process.argv.slice(2), w = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--use-gl=angle', '--ignore-gpu-blocklist'] });
  for (const [vw, vh] of [[320, 568], [360, 640], [390, 664], [390, 844], [844, 390], [768, 1024]]) {
    const p = await b.newPage(), n = vw + 'x' + vh; await p.setViewport({ width: vw, height: vh, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    p.on('pageerror', (e) => console.log(n, 'ERR', e.message)); p.on('response', (r) => r.status() >= 400 && console.log(n, r.status(), r.url()));
    await p.goto(url, { waitUntil: 'load' }); await p.waitForFunction('AJ.s>.99', { timeout: 30000 }); await w(700); await p.screenshot({ path: `${out}/m-${n}-1.png` });
    const rep = await p.evaluate(() => {
      const iw = innerWidth, o = [], R = (s) => document.querySelector(s).getBoundingClientRect(), hit = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom - 1 && b.top < a.bottom - 1;
      const bar = R('#bar'); ['h1', '.line', '.stage', '.res', '.mast'].forEach((s) => { if (hit(R(s), bar)) o.push('bar covers ' + s); });
      if (R('.say').top < R('.mast').bottom - 4) o.push('headline under header ' + Math.round(R('.say').top)); o.push('space for mockup ' + Math.round(R('.say').top - R('.mast').bottom));
      document.querySelectorAll('a,button,input').forEach((e) => { const r = e.getBoundingClientRect(); if (!r.width || e.closest('dialog,.skip') || e.closest('p') || e.closest('small')) return; if (r.height < 40 || r.width < 36) o.push('small ' + (e.textContent || e.id).trim().slice(0, 18) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height)); });
      document.querySelectorAll('h1,h2,h3,p,dt,dd,li,legend,small').forEach((e) => { if (e.closest('.show,dialog')) return; const r = e.getBoundingClientRect(); if (r.width && (r.right > iw + 1 || r.left < -1)) o.push('off ' + e.textContent.slice(0, 18)); });
      if (document.documentElement.scrollWidth > iw) o.push('sideways'); return o;
    });
    console.log(n, JSON.stringify(rep));
    await p.tap('#bar .q'); await w(500); await p.screenshot({ path: `${out}/m-${n}-2.png` }); console.log(n, 'panel', await p.evaluate(() => { const r = document.getElementById('cmd').getBoundingClientRect(); return [r.top, r.bottom, innerHeight, document.activeElement.id].map((x) => x.toFixed ? Math.round(x) : x).join(' '); })); await p.tap('#cmd .x'); await w(200);
    await p.evaluate(() => scrollTo(0, document.querySelector('.work').offsetTop)); await w(600); await p.evaluate(() => document.querySelectorAll('.nums button')[3].click()); await w(1500); await p.screenshot({ path: `${out}/m-${n}-3.png` }); console.log(n, 'work', await p.evaluate(() => [document.querySelector('.nums .on').textContent, Math.round(document.querySelectorAll('.wk')[3].getBoundingClientRect().left)].join(' ')));
    const at = async (sel, k, off = 0) => { await p.evaluate((s, f) => { const e = document.querySelector(s); scrollTo(0, e.getBoundingClientRect().top + scrollY + f); }, sel, off); await w(1800); await p.screenshot({ path: `${out}/m-${n}-${k}.png` }); };
    await at('.ai', 4, vh * .35); await at('.ai', 5, vh * .7); await at('.plan', 6); await p.evaluate(() => scrollTo(0, 1e6)); await w(1200); await p.screenshot({ path: `${out}/m-${n}-7.png` });
    await p.close();
  }
  const p = await b.newPage(), c = await p.createCDPSession(); await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 3, isMobile: true, hasTouch: true }); await c.send('Emulation.setCPUThrottlingRate', { rate: 4 }); await c.send('Network.enable'); await c.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 2e5, uploadThroughput: 9e4 });
  const t0 = Date.now(); await p.goto(url, { waitUntil: 'load', timeout: 90000 }); const t1 = Date.now() - t0; await p.waitForFunction('AJ.s>.99', { timeout: 60000 }).catch(() => {}); const t2 = Date.now() - t0;
  console.log('slow phone', 'load', t1, 'first product', t2, 'KB', await p.evaluate(() => Math.round(performance.getEntriesByType('resource').reduce((s, r) => s + r.transferSize, 0) / 1024)), 'fps', await p.evaluate(() => new Promise((r) => { let k = 0; const t = performance.now(), f = () => { k++; performance.now() - t < 3000 ? requestAnimationFrame(f) : r(Math.round(k / 3)); }; f(); })), await p.evaluate(() => JSON.stringify(performance.getEntriesByType('resource').filter((r) => r.transferSize > 60000).map((r) => r.name.split('/').pop() + ' ' + Math.round(r.transferSize / 1024)))));
  await b.close();
})();
