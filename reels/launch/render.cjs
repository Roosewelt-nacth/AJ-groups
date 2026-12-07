// node render.cjs sheet out.jpg 1,4.1,8   |   node render.cjs video out.mp4
const puppeteer = require('../rec/node_modules/puppeteer-core'), { spawn, execSync } = require('child_process'), fs = require('fs');
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe', FPS = 60, DUR = 25.5, SPEED = 4 / 3; // film.html is timed over 34 s; played 4/3 faster
const FF = execSync('python -c "import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())"').toString().trim();
const [, , mode, out, list] = process.argv;
(async () => {
  const b = await puppeteer.launch({ executablePath: CHROME, headless: true, protocolTimeout: 0, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader', '--hide-scrollbars', '--force-device-scale-factor=1'] });
  const p = await b.newPage(); await p.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 1 });
  p.on('pageerror', e => console.log('[pageerror]', e.message));
  await p.goto('http://localhost:8766/reels/launch/film.html?rec', { waitUntil: 'load' }); await p.evaluate(() => window.ready);
  const shot = async t => { await p.evaluate(x => new Promise(r => { render(x); requestAnimationFrame(() => requestAnimationFrame(r)); }), t); return p.screenshot({ type: 'jpeg', quality: mode === 'video' ? 96 : 80, optimizeForSpeed: true }); };
  if (mode === 'bounds') {
    console.log(await p.evaluate(() => { const r = { lap: [1e9, 1e9, -1e9, -1e9], tab: [1e9, 1e9, -1e9, -1e9] }; for (let f = 0; f < 34 * 45; f++) { const t = f / 45; render(t); const a = t >= 5.5 && t < 14 ? ['lap', '#lap .lid', '#deck'] : t >= 14 && t < 20 ? ['tab', '#tab .lid'] : null; if (!a) continue; for (const q of a.slice(1)) { const b = document.querySelector(q).getBoundingClientRect(), x = r[a[0]]; x[0] = Math.min(x[0], b.left); x[1] = Math.min(x[1], b.top); x[2] = Math.max(x[2], b.right); x[3] = Math.max(x[3], b.bottom); } } const tx = {}; for (let f = 0; f < 34 * 30; f++) { const t = f / 30; render(t); for (const id of ['big', 'cap', 'vn', 'vc', 'url', 'pres']) { const e = document.getElementById(id); let o = 1; for (let n = e; n && n.style; n = n.parentElement) { const c = getComputedStyle(n).opacity; o *= +c; } if (o < .98 || !e.textContent && id !== 'pres') continue; const g = document.createRange(); g.selectNodeContents(e); const b = g.getBoundingClientRect(), x = tx[id] || (tx[id] = [1e9, 1e9, -1e9, -1e9]); x[0] = Math.min(x[0], b.left | 0); x[1] = Math.min(x[1], b.top | 0); x[2] = Math.max(x[2], Math.ceil(b.right)); x[3] = Math.max(x[3], Math.ceil(b.bottom)); } } r.text = tx; r.cards = []; for (const c of [20.5, 21.5, 22.5, 23.5, 24.3, 24.8, 25.3, 25.8]) { render(c); const h = document.getElementById('vcard').getBoundingClientRect(), n = document.getElementById('vtext').getBoundingClientRect(), m = document.getElementById('vn'), q = document.getElementById('vb1').getBoundingClientRect(), w = document.getElementById('vb2').getBoundingClientRect(); r.cards.push({ n: m.textContent, lines: Math.round(m.offsetHeight / parseFloat(getComputedStyle(m).lineHeight)), textFits: n.left >= h.left && n.right <= h.right && n.bottom <= h.bottom, nameFits: m.scrollWidth <= m.clientWidth, stackIn: Math.min(q.left, w.left) >= 0 && Math.max(q.right, w.right) <= 1080 }); } r.fonts = ['400 40px "Instrument Serif"', 'italic 400 40px "Instrument Serif"', '500 20px Inter'].map(q => document.fonts.check(q)); r.images = [...document.images].filter(m => !m.naturalWidth).map(m => m.src); return JSON.stringify(r); }));
  } else if (mode === 'sheet') {
    const ts = list.split(',').map(Number), dir = out + '_f'; fs.mkdirSync(dir, { recursive: true });
    for (let i = 0; i < ts.length; i++) fs.writeFileSync(`${dir}/${String(i).padStart(3, '0')}.jpg`, await shot(ts[i]));
    execSync(`"${FF}" -y -loglevel error -framerate 1 -i "${dir}/%03d.jpg" -vf "scale=270:-1,tile=6x${Math.ceil(ts.length / 6)}" -frames:v 1 "${out}"`);
  } else {
    const f = spawn(FF, ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', FPS, '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-vf', 'scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
    const N = Math.round(DUR * FPS), t0 = Date.now();
    for (let i = 0; i < N; i++) { const j = await shot(i / FPS * SPEED); if (!f.stdin.write(j)) await new Promise(r => f.stdin.once('drain', r)); if (i % 120 === 0) console.log(i, '/', N, ((Date.now() - t0) / 1000 | 0) + 's'); }
    f.stdin.end(); await new Promise(r => f.on('close', r)); console.log('wrote', out);
  }
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
