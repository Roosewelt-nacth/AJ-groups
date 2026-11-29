const puppeteer = require('./node_modules/puppeteer-core');
const [url, out, sel] = process.argv.slice(2);
(async () => {
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
  for (const [n, vp] of [['lap', { width: 1440, height: 900 }], ['ph', { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true }]]) {
    const p = await b.newPage(); await p.setViewport(vp); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
    await p.goto(url, { waitUntil: 'networkidle0' }); await new Promise((r) => setTimeout(r, 3000));
    await p.evaluate((s) => { document.querySelectorAll('.rv').forEach((e) => e.classList.add('in')); const el = document.querySelector(s); scrollTo(0, el.getBoundingClientRect().top + scrollY - 60); }, sel);
    await new Promise((r) => setTimeout(r, 2500)); await p.evaluate(() => document.querySelectorAll('.rv').forEach((e) => e.classList.add('in'))); await new Promise((r) => setTimeout(r, 1200));
    await p.screenshot({ path: out + '-' + n + '.png' }); console.log(n, errs.join(';') || 'no errors');
  }
  await b.close();
})();
