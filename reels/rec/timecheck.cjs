// Fakes the clock to check the 6 pm IST opening of /bunbun/ and the home page card.
const puppeteer = require('./node_modules/puppeteer-core');
const base = process.argv[2];
(async () => {
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
  for (const [label, iso] of [['5:59 pm IST', '2026-11-29T12:29:00Z'], ['6:00 pm IST', '2026-11-29T12:30:05Z'], ['next day', '2026-11-30T05:00:00Z']]) {
    const p = await b.newPage(); const T = Date.parse(iso);
    await p.evaluateOnNewDocument((T) => { const off = T - Date.now(); const N = Date.now; Date.now = () => N() + off; const D = Date; globalThis.Date = class extends D { constructor(...a) { super(...(a.length ? a : [N() + off])); } static now() { return N() + off; } }; }, T);
    await p.goto(base + '/bunbun/', { waitUntil: 'networkidle2' }); await new Promise((r) => setTimeout(r, 1500));
    const bb = await p.evaluate(() => ({ url: location.pathname, noindex: !!document.querySelector('meta[name=robots]'), table: !!document.querySelector('.tbl-in img'), chat: !!document.querySelector('.am-launch') }));
    await p.goto(base + '/', { waitUntil: 'networkidle2' }); await new Promise((r) => setTimeout(r, 2500));
    const home = await p.evaluate(() => { const t = document.body.innerText; return { visit: /Visit Bun Bun Cafe/i.test(t), nowOpen: /Now open/i.test(t), link: !!document.querySelector('a[href*="bunbun"]') }; });
    console.log(label, JSON.stringify({ bunbun: bb, home }));
    await p.close();
  }
  await b.close();
})();
