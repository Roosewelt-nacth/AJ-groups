// Captures current site chapters for the launch film. Serve the repo root on port 8766 first.
const puppeteer = require('../rec/node_modules/puppeteer-core'), fs = require('fs'), path = require('path');
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe', OUT = path.join(__dirname, 'shots');
const CH = { home: 0, about: 1, founder: 2, vision: 4, ventures: 5, contact: 14 };
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader', '--hide-scrollbars'] });
  const p = await b.newPage();
  await p.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'dark' }]);
  await p.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  for (const [n, s] of Object.entries(CH)) {
    await p.goto(`http://localhost:8766/?s=${s}&t=3`, { waitUntil: 'load' });
    await new Promise(r => setTimeout(r, 3500));
    await p.screenshot({ path: path.join(OUT, n + '.jpg'), type: 'jpeg', quality: 90 });
    console.log('shot', n);
  }
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
