// Renders the transparent title for the Thursday logo-build reel (week.html?k=bts) to out/week/bts-title.png
const puppeteer = require('../../rec/node_modules/puppeteer-core'); const path = require('path');
(async () => { const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
  const p = await b.newPage(); await p.setViewport({ width: 1920, height: 1080 });
  await p.goto('http://localhost:5173/reels/alven/stories/week.html?k=bts', { waitUntil: 'load' }); await p.waitForFunction(() => window.__done === true);
  await p.evaluate(() => { document.documentElement.style.background = 'transparent'; document.body.style.background = 'transparent'; });
  await (await p.$('#cv')).screenshot({ path: path.join(__dirname, 'out', 'week', 'bts-title.png'), omitBackground: true }); await b.close(); console.log('ok'); })();
