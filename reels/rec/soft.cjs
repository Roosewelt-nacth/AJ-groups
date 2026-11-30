const puppeteer = require('./node_modules/puppeteer-core');
const [url, out] = process.argv.slice(2);
(async () => {
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--use-gl=angle', '--ignore-gpu-blocklist'] });
  for (const [n, vp] of [['l', { width: 1440, height: 900 }], ['p', { width: 390, height: 844, isMobile: true, hasTouch: true }]]) {
    const p = await b.newPage(); await p.setViewport(vp); p.on('pageerror', (e) => console.log(n, 'ERR', e.message)); p.on('console', (m) => ['error', 'warn'].includes(m.type()) && console.log(n, m.type(), m.text().slice(0, 300))); p.on('response', (r) => r.status() >= 400 && console.log(r.status(), r.url()));
    await p.goto(url, { waitUntil: 'load' }); await new Promise((r) => setTimeout(r, 2500));
    const go = async (f, name) => { await p.evaluate((y) => scrollTo(0, y), await p.evaluate(f)); await new Promise((r) => setTimeout(r, 2200)); await p.screenshot({ path: `${out}/${n}-${name}.png` }); };
    const top = (s, o = 0) => `document.querySelector('${s}').getBoundingClientRect().top+scrollY+${o}`;
    await go('0', '1'); await go(top('.services'), '2'); await go(top('.work', 60), '3'); await go(top('.ai', 300), '4'); await go(top('.proof'), '5'); await go(top('.plan'), '6'); await go('document.body.scrollHeight', '7');
    console.log(n, 'sideways', await p.evaluate(() => document.documentElement.scrollWidth - innerWidth), 'fps', await p.evaluate(() => new Promise((r) => { scrollTo(0, 0); let c = 0; const t = performance.now(); const f = () => { c++; performance.now() - t < 2000 ? requestAnimationFrame(f) : r(Math.round(c / 2)); }; f(); })));
  }
  await b.close();
})();
