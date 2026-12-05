// Exports every Story frame of stories.html to out/<name>.png (1080x1920). Needs the repo served at http://localhost:5173/
const puppeteer = require('../../rec/node_modules/puppeteer-core');
const fs = require('fs'), path = require('path');
const NAMES = (process.argv[2] || 'frag1,frag2,frag3,remind,h6,h3,h1,m10,sunday').split(',');
(async () => {
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
  const p = await b.newPage(); await p.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 1 });
  p.on('pageerror', e => console.log('[err]', e.message));
  fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true });
  for (const n of NAMES) {
    await p.setViewport(n === 'og' ? { width: 1200, height: 630 } : (n === 'ppa' || n === 'ppb') ? { width: 1080, height: 1080 } : { width: 1080, height: 1920 });
    await p.goto('http://localhost:5173/reels/alven/stories/stories.html?k=' + n, { waitUntil: 'load' });
    await p.waitForFunction(() => window.__done === true, { timeout: 15000 });
    await (await p.$('#cv')).screenshot({ path: path.join(__dirname, 'out', n + '.png') });
    console.log('ok', n);
  }
  await b.close();
})().catch(e => { console.error('FAILED', e.message); process.exit(1); });
