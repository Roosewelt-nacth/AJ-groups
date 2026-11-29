// Captures the Bun Bun page for the teaser mockups: laptop full page, phone full page, phone with a menu card open.
// usage: node capture.cjs   (the repo must be served at http://localhost:5173)
const puppeteer = require('../rec/node_modules/puppeteer-core');
const path = require('path');
const URL = 'http://localhost:5173/bunbun/?preview&season=1';
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const out = (f) => path.join(__dirname, f);

async function settle(page) {
  await sleep(3500);
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 300) { await page.evaluate((y) => scrollTo(0, y), y); await sleep(120); }
  await page.evaluate(() => { scrollTo(0, 0); document.querySelectorAll('.rv').forEach((e) => e.classList.add('in')); document.documentElement.classList.add('ready', 'settled'); });
  await sleep(1500);
}

(async () => {
  const b = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--hide-scrollbars', '--force-device-scale-factor=1'] });
  try {
    const p = await b.newPage();
    await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    await p.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
    await p.goto(URL, { waitUntil: 'networkidle0' }); await settle(p);
    await p.screenshot({ path: out('site-desk.jpg'), type: 'jpeg', quality: 90, fullPage: true });

    const m = await b.newPage();
    await m.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    await m.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    await m.goto(URL, { waitUntil: 'networkidle0' }); await settle(m);
    await m.screenshot({ path: out('site-mob.jpg'), type: 'jpeg', quality: 88, fullPage: true });
    await m.evaluate(() => document.querySelector('#trayg .cp').click()); await sleep(1200);
    await m.screenshot({ path: out('site-mob-card.jpg'), type: 'jpeg', quality: 88 });
    console.log('captured');
  } finally { await b.close(); }
})().catch((e) => { console.error('FAILED', e.message); process.exit(1); });
