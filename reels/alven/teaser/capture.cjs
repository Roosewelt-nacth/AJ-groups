// Captures the live Alven page for the teaser, with the logo hidden (header mark, spine mark, the Alven folder image).
// usage: node capture.cjs   (needs the repo served at http://localhost:5173/)
const puppeteer = require('../../rec/node_modules/puppeteer-core');
const path = require('path');
const OUT = path.join(__dirname, 'img');
const wait = ms => new Promise(r => setTimeout(r, ms));
const HIDE = `.logo .lm,.logo .lw{visibility:hidden}
.logo{position:relative;width:236px;height:26px}
.logo::after{content:"";position:absolute;inset:-6px -8px;border:1px dashed rgba(238,246,243,.55)}
.spine .slash{visibility:hidden}
.fold[data-p="4"] .im img{filter:blur(26px) brightness(.7)!important}
.mo-dock,.vt-dock{display:none!important}`;
(async () => {
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--hide-scrollbars', '--use-angle=d3d11', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage();
  await p.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1.5 });
  await p.evaluateOnNewDocument(() => { try { localStorage.setItem('alventheme', 'dark'); } catch (e) {} });
  await p.goto('http://localhost:5173/alven/?hour=20', { waitUntil: 'load' });
  await p.addStyleTag({ content: HIDE }); await wait(3500);
  const shot = async (name) => { await p.screenshot({ path: path.join(OUT, name + '.jpg'), type: 'jpeg', quality: 88 }); console.log('shot', name); };
  const to = async (sel, off = 0) => { await p.evaluate((s, o) => { const e = document.querySelector(s); scrollTo(0, e.getBoundingClientRect().top + scrollY + o); }, sel, off); await wait(2200); };
  await p.mouse.move(980, 420); await wait(1200); await shot('t-hero');
  await to('.mq', -360); await shot('t-marquee');
  await to('#arch', -40); await wait(1500); await shot('t-folders');
  const f = await p.$$('.fold'); let bb = await f[1].boundingBox(); await p.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await wait(1600); await shot('t-folder-open');
  bb = await f[3].boundingBox(); await p.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await wait(1600); await shot('t-folder-open2');
  await p.mouse.move(20, 20);
  await to('#services', 120); const c = await p.$$('#cards .card'); bb = await c[1].boundingBox(); await p.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await wait(1600); await shot('t-services');
  await to('#process', -10); await wait(1000); await shot('t-process');
  await to('#contact', -10); await shot('t-contact');
  await b.close();
})().catch(e => { console.error('FAILED', e.message); process.exit(1); });
