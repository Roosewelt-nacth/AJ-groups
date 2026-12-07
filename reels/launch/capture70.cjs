// Captures real site pages for the 70 s film. Serve the repo root on port 8766 first.
const puppeteer = require('../rec/node_modules/puppeteer-core'), path = require('path'), fs = require('fs');
const OUT = path.join(__dirname, 'shots'), wait = ms => new Promise(r => setTimeout(r, ms));
const D = { d_home: '/?s=0&t=3', d_about: '/?s=1&t=3', d_vent: '/?s=5&t=3', d_alven: '/?s=7&t=3', d_fovo: '/?s=8&t=3', d_contact: '/?s=14&t=3', w_alven: '/alven/', w_fovo: '/fovo/', w_cloth: '/clothing/' };
const M = { m_home: '/?s=0&sw=0&t=3', m_about: '/?s=1&sw=1&t=3', m_vent: '/?s=5&sw=5&t=3', m_contact: '/?s=14&sw=14&t=3' };
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader', '--hide-scrollbars'] });
  const p = await b.newPage(); await p.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'dark' }]);
  const go = async (n, u) => { await p.goto('http://localhost:8766' + u, { waitUntil: 'load' }); await wait(u.startsWith('/?') ? 3500 : 5000); await p.screenshot({ path: path.join(OUT, n + '.jpg'), type: 'jpeg', quality: 90 }); console.log(n, p.url().replace('http://localhost:8766', '')); };
  await p.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 }); for (const k in D) await go(k, D[k]);
  await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true }); for (const k in M) await go(k, M[k]);
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
