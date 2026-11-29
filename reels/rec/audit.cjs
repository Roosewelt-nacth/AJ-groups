// Live Bun Bun audit: speed (desktop + throttled phone) and layout at many sizes.
const puppeteer = require('./node_modules/puppeteer-core');
const URL = process.argv[2] || 'https://ajgroups.co/bunbun/?preview&season=1';
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const b = await puppeteer.launch({ executablePath: CHROME, headless: true });
  const out = { speed: [], layout: [] };
  try {
    for (const [name, vp, slow] of [['desktop', { width: 1440, height: 900 }, false], ['phone 4G', { width: 390, height: 844, deviceScaleFactor: 3, isMobile: true, hasTouch: true }, true]]) {
      const p = await b.newPage(); const cdp = await p.target().createCDPSession();
      await cdp.send('Network.enable'); await cdp.send('Network.clearBrowserCache');
      if (slow) { await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 750e3 / 8 }); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 }); }
      await p.setViewport(vp);
      await p.evaluateOnNewDocument(() => { window.__lcp = 0; window.__cls = 0; new PerformanceObserver((l) => l.getEntries().forEach((e) => { window.__lcp = e.startTime; })).observe({ type: 'largest-contentful-paint', buffered: true }); new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (!e.hadRecentInput) window.__cls += e.value; })).observe({ type: 'layout-shift', buffered: true }); });
      const errs = []; p.on('pageerror', (e) => errs.push(e.message)); p.on('requestfailed', (r) => errs.push('FAILED ' + r.url()));
      p.on('response', (r) => { if (r.status() >= 400) errs.push(r.status() + ' ' + r.url()); });
      await p.goto(URL, { waitUntil: 'load', timeout: 90000 }); await sleep(4000);
      const m = await p.evaluate(() => { const n = performance.getEntriesByType('navigation')[0], fcp = performance.getEntriesByName('first-contentful-paint')[0];
        const res = performance.getEntriesByType('resource'); const kb = Math.round((n.transferSize + res.reduce((s, r) => s + (r.transferSize || 0), 0)) / 1024);
        const big = res.filter((r) => r.transferSize > 80000).map((r) => r.name.split('/').pop().split('?')[0] + ' ' + Math.round(r.transferSize / 1024) + 'KB');
        return { ttfb: Math.round(n.responseStart), fcp: Math.round(fcp ? fcp.startTime : 0), lcp: Math.round(window.__lcp), load: Math.round(n.loadEventEnd), cls: +window.__cls.toFixed(3), requests: res.length + 1, kb, big }; });
      out.speed.push({ name, ...m, errors: errs.slice(0, 6) }); await p.close();
    }
    const sizes = [[320, 568], [360, 740], [375, 667], [390, 844], [414, 896], [768, 1024], [820, 1180], [1024, 768], [1280, 720], [1366, 768], [1440, 900], [1920, 1080], [844, 390]];
    for (const [w, h] of sizes) {
      const p = await b.newPage(); await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
      await p.setViewport({ width: w, height: h, isMobile: w < 900, hasTouch: w < 900 });
      await p.goto(URL, { waitUntil: 'networkidle2', timeout: 90000 }); await sleep(1500);
      await p.evaluate(async () => { const H = document.body.scrollHeight; for (let y = 0; y < H; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); } scrollTo(0, 0); document.querySelectorAll('.rv').forEach((e) => e.classList.add('in')); });
      await sleep(600);
      const r = await p.evaluate(() => {
        const iw = innerWidth, issues = [];
        if (document.documentElement.scrollWidth > iw + 1) issues.push('page scrolls sideways (' + document.documentElement.scrollWidth + 'px)');
        const vis = (e) => { const s = getComputedStyle(e); return s.display !== 'none' && s.visibility !== 'hidden' && +s.opacity > 0.05 && e.getClientRects().length; };
        document.querySelectorAll('main a, main button, main h1, main h2, main h3, main p, footer a, nav a, .pb').forEach((e) => { if (!vis(e) || e.closest('dialog,.am-panel,[hidden]')) return; const b = e.getBoundingClientRect(); if (b.width && (b.right > iw + 1 || b.left < -1)) issues.push('off-screen: ' + (e.textContent || e.className).trim().slice(0, 30) + ' ' + Math.round(b.left) + '-' + Math.round(b.right)); if (e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).overflow !== 'visible' && e.matches('a,button,.pb')) issues.push('text clipped: ' + e.textContent.trim().slice(0, 30)); });
        const btns = [...document.querySelectorAll('main a.pb, main button.pb, .cp')].filter(vis).map((e) => [e, e.getBoundingClientRect()]);
        for (let i = 0; i < btns.length; i++) for (let j = i + 1; j < btns.length; j++) { const a = btns[i][1], c = btns[j][1]; if (a.left < c.right - 2 && c.left < a.right - 2 && a.top < c.bottom - 2 && c.top < a.bottom - 2 && !btns[i][0].contains(btns[j][0])) issues.push('overlap: ' + btns[i][0].textContent.trim().slice(0, 20) + ' / ' + btns[j][0].textContent.trim().slice(0, 20)); }
        if (iw < 900) document.querySelectorAll('main a, main button, nav a, nav button').forEach((e) => { if (!vis(e)) return; const b = e.getBoundingClientRect(); if (b.width && b.height && (b.height < 32 || b.width < 32)) issues.push('small tap target: ' + (e.textContent || e.getAttribute('aria-label') || '').trim().slice(0, 24) + ' ' + Math.round(b.width) + 'x' + Math.round(b.height)); });
        const broken = [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && i.getAttribute('src')).map((i) => 'broken image ' + i.src.split('/').pop()); issues.push(...broken);
        const L = document.querySelector('.am-launch'); if (L) { const a = L.getBoundingClientRect(); if (a.right > iw || a.bottom > innerHeight) issues.push('chat button off screen'); }
        return [...new Set(issues)];
      });
      out.layout.push({ size: w + 'x' + h, issues: r }); await p.close();
    }
  } finally { await b.close(); }
  console.log(JSON.stringify(out, null, 1));
})().catch((e) => { console.error('FAILED', e.message); process.exit(1); });
