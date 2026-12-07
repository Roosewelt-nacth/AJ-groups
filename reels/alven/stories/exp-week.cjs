// Exports the launch-week posts from week.html to out/week/. Needs the repo served at http://localhost:5173/
const puppeteer = require('../../rec/node_modules/puppeteer-core');
const fs = require('fs'), path = require('path');
const SETS = [['svc', 7, 'Mon-Services'], ['work', 6, 'Wed-Work'], ['proc', 7, 'Fri-Process']];
const ONLY = process.argv[2];
(async () => {
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
  const p = await b.newPage(); p.on('pageerror', e => console.log('[err]', e.message));
  const dir = path.join(__dirname, 'out', 'week'); fs.mkdirSync(dir, { recursive: true });
  const jobs = [];
  for (const [k, n, name] of SETS) for (let i = 0; i < n; i++) jobs.push([k + i, `Alven-${name}-${i + 1}.png`, 1350]);
  jobs.push(['poll', 'Alven-Sat-Story-Poll.png', 1920], ['ask', 'Alven-Sun-Story-Questions.png', 1920], ['newpost', 'Alven-Story-New-Post.png', 1920]);
  for (const [k, file, h] of jobs) {
    if (ONLY && !k.startsWith(ONLY)) continue;
    await p.setViewport({ width: 1080, height: h, deviceScaleFactor: 1 });
    await p.goto('http://localhost:5173/reels/alven/stories/week.html?k=' + k, { waitUntil: 'load' });
    await p.waitForFunction(() => window.__done === true, { timeout: 15000 });
    await (await p.$('#cv')).screenshot({ path: path.join(dir, file) });
    console.log('ok', file);
  }
  await b.close();
})().catch(e => { console.error('FAILED', e.message); process.exit(1); });
