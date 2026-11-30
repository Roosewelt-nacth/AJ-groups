const puppeteer = require('./node_modules/puppeteer-core');
const [url, out] = process.argv.slice(2);
(async () => {
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--use-gl=angle', '--ignore-gpu-blocklist'] });
  for (const [n, vp] of [['l', { width: 1440, height: 900 }], ['p', { width: 390, height: 844, isMobile: true, hasTouch: true }]]) {
    const p = await b.newPage(); await p.setViewport(vp); p.on('pageerror', (e) => console.log(n, 'ERR', e.message)); p.on('console', (m) => ['error', 'warn'].includes(m.type()) && console.log(n, m.type(), m.text().slice(0, 300)));
    const w = (ms) => new Promise((r) => setTimeout(r, ms)), shot = (k) => p.screenshot({ path: `${out}/h${n}-${k}.png` });
    await p.goto(url, { waitUntil: 'load' }); const until = (f) => p.waitForFunction(f, { timeout: 30000, polling: 40 });
    await until('AJ.s>.01'); await shot(1); await until('AJ.s>.5'); await shot(2); await until('AJ.s>.99'); await w(400); await shot(3); await until('AJ.p==1&&AJ.s>.99'); await w(300); await shot(4);
    await p.type('#idea', 'I run a clinic and need booking'); await p.keyboard.press('Enter'); await until('AJ.p==2&&AJ.s>.99'); await w(500); await shot(5);
    console.log(n, await p.evaluate(() => [document.querySelector('.res').textContent, decodeURIComponent(document.getElementById('pw').href).slice(40)].join(' | ')));
    await p.evaluate(() => document.activeElement.blur()); await p.keyboard.press('/'); await w(600); await p.type('#cq', 'cost'); await w(200); await p.keyboard.press('Enter'); await w(400); await shot(6); await p.keyboard.press('Escape');
    await p.evaluate(() => scrollTo(0, innerHeight * .4)); await w(1500); await shot(7);
    console.log(n, 'sideways', await p.evaluate(() => document.documentElement.scrollWidth - innerWidth), 'open', await p.evaluate(() => document.getElementById('cmd').open));
  }
  await b.close();
})();
