const puppeteer = require('./node_modules/puppeteer-core');
const out = process.argv[2];
(async () => {
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--use-gl=angle', '--enable-webgl', '--ignore-gpu-blocklist'] });
  for (const [n, u] of [['bunbun', 'https://ajgroups.co/bunbun/'], ['ajgroups', 'https://ajgroups.co/'], ['hooplife', 'https://roosewelt-nacth.github.io/HoopLife/'], ['vimusement', 'https://roosewelt-nacth.github.io/Vimusement/'], ['carols', 'https://roosewelt-nacth.github.io/carols/'], ['invite', 'https://roosewelt-nacth.github.io/AJ-LMC/']]) {
    for (const [s, vp] of [['d', { width: 1440, height: 900 }], ['m', { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true }]]) {
      const p = await b.newPage(); await p.setViewport(vp);
      try { await p.goto(u, { waitUntil: 'load', timeout: 45000 }); await new Promise((r) => setTimeout(r, 8000)); await p.screenshot({ path: `${out}/${n}-${s}.png` }); console.log(n, s, await p.title()); } catch (e) { console.log(n, s, 'ERR', e.message); }
      await p.close();
    }
  }
  await b.close();
})();
