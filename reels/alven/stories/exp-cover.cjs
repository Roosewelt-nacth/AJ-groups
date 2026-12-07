// Exports the promo reel cover and Story backdrop from cover.html to out/. Needs the repo served at http://localhost:5173/
const puppeteer = require('../../rec/node_modules/puppeteer-core');
const path = require('path');
(async () => {
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
  const p = await b.newPage(); await p.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 1 });
  p.on('pageerror', e => console.log('[err]', e.message));
  for (const [k, n] of [['cover', 'Alven-Promo-Reel-Cover'], ['share', 'Alven-Promo-Story-Backdrop']]) {
    await p.goto('http://localhost:5173/reels/alven/stories/cover.html?k=' + k, { waitUntil: 'load' });
    await p.waitForFunction(() => window.__done === true, { timeout: 15000 });
    await (await p.$('#cv')).screenshot({ path: path.join(__dirname, 'out', n + '.png') });
    console.log('ok', n);
  }
  await b.close();
})().catch(e => { console.error('FAILED', e.message); process.exit(1); });
