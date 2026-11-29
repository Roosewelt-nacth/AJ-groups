const puppeteer = require('./node_modules/puppeteer-core');
const [url, out] = process.argv.slice(2);
(async () => {
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
  const p = await b.newPage(); await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await p.goto(url, { waitUntil: 'networkidle0' }); await new Promise((r) => setTimeout(r, 2500));
  const info = await p.evaluate(() => { const s = document.getElementById('tray'), r = s.getBoundingClientRect(); return { top: r.top + scrollY, h: r.height }; });
  const fr = [0, .3, .6, .85, 1];
  for (let i = 0; i < fr.length; i++) {
    await p.evaluate((y) => { document.querySelectorAll('.rv').forEach((e) => e.classList.add('in')); scrollTo(0, y); }, info.top + (info.h - 844) * fr[i]);
    await new Promise((r) => setTimeout(r, 900));
    const d = await p.evaluate(() => { const st = document.querySelector('.tbl-stick').getBoundingClientRect(), im = document.querySelector('.tbl-in').getBoundingClientRect(), t = document.querySelector('.tbl').getBoundingClientRect(); return { stick: [Math.round(st.top), Math.round(st.bottom)], img: [Math.round(im.left), Math.round(im.top), Math.round(im.right), Math.round(im.bottom)], tbl: [Math.round(t.top), Math.round(t.bottom)], pos: getComputedStyle(document.querySelector('.tbl-stick')).position }; });
    console.log(fr[i], JSON.stringify(d));
    await p.screenshot({ path: out + i + '.png' });
  }
  console.log(JSON.stringify(info)); await b.close();
})();
