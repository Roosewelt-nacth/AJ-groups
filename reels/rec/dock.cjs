const puppeteer = require('./node_modules/puppeteer-core');
const [url, out] = process.argv.slice(2), w = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => { const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--use-gl=angle', '--ignore-gpu-blocklist'] });
  for (const [n, vp] of [['l', { width: 1440, height: 900 }], ['p', { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true }]]) {
    const p = await b.newPage(); await p.setViewport(vp); p.on('pageerror', (e) => console.log(n, 'ERR', e.message)); await p.goto(url, { waitUntil: 'load' }); await w(6500); await p.screenshot({ path: `${out}/d${n}1.png` });
    await p.click('#bar .q'); await w(1200); await p.screenshot({ path: `${out}/d${n}2.png` }); await p.click('#cmd .x');
    await p.evaluate(() => scrollTo(0, document.querySelector('#work').offsetTop)); await w(2000); await p.screenshot({ path: `${out}/d${n}3.png` });
    await p.evaluate(() => { document.querySelector('#plan').scrollIntoView(); document.querySelectorAll('.opts button')[1].click(); }); await w(2200); await p.screenshot({ path: `${out}/d${n}4.png` });
    console.log(n, await p.evaluate(() => { const g = document.querySelector('#bar .go'), r = document.querySelector('#bar').getBoundingClientRect(); return [g.textContent, decodeURIComponent(g.href).slice(-30), Math.round(r.left), Math.round(r.right), innerWidth, [...document.querySelectorAll('.tabs a')].map((t) => t.getAttribute('aria-current'))].join(' | '); }));
    if (n === 'l') { await p.click('.tabs a:nth-of-type(2)'); await w(2500); console.log('tab jump', await p.evaluate(() => Math.round(document.querySelector('#work').getBoundingClientRect().top))); }
  } await b.close(); })();
