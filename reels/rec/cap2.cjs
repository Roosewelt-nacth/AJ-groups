// Sharp captures of the live projects for the software landing mockup.
const puppeteer = require('./node_modules/puppeteer-core');
const out = process.argv[2], w = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--hide-scrollbars'] });
  for (const [n, u] of [['bunbun', 'https://ajgroups.co/bunbun/'], ['carols', 'https://roosewelt-nacth.github.io/carols/'], ['vimusement', 'https://roosewelt-nacth.github.io/Vimusement/']])
    for (const [s, vp] of [['d', { width: 1200, height: 750, deviceScaleFactor: 2 }], ['m', { width: 390, height: 844, deviceScaleFactor: 3, isMobile: true, hasTouch: true }]]) {
      const p = await b.newPage(); await p.setViewport(vp); await p.goto(u, { waitUntil: 'load', timeout: 60000 }); await w(6000);
      await p.evaluate(() => { const e = [...document.querySelectorAll('button')].find((x) => x.textContent.trim() === 'English' && x.closest('[role=dialog],[class*=lang],[class*=toast]')); if (e) e.click(); document.querySelectorAll('.am-launch').forEach((x) => { x.style.display = 'none'; }); });
      await w(6000); await p.screenshot({ path: `${out}/x-${n}-${s}.png` }); await p.close();
    }
  await b.close();
})();
