// node render70.cjs check | node render70.cjs sheet out.jpg 1,4,8 | node render70.cjs video out.mp4
const puppeteer = require('../rec/node_modules/puppeteer-core'), { spawn, execSync } = require('child_process'), fs = require('fs');
const FPS = 60, DUR = 37.08, FF = execSync('python -c "import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())"').toString().trim();
const [, , mode, out, list] = process.argv;
(async () => {
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, protocolTimeout: 0, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader', '--hide-scrollbars', '--force-device-scale-factor=1'] });
  const p = await b.newPage(); await p.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 });
  let errs = 0; p.on('pageerror', e => { errs++; console.log('[pageerror]', e.message); }); p.on('requestfailed', r => { errs++; console.log('[failed]', r.url()); }); p.on('response', r => { if (r.status() >= 400) { errs++; console.log('[http]', r.status(), r.url()); } });
  await p.goto('http://localhost:8766/reels/launch/film169.html?rec', { waitUntil: 'load' }); await p.evaluate(() => window.ready);
  const shot = async t => { await p.evaluate(x => new Promise(r => { render(filmAt(x), x); requestAnimationFrame(() => requestAnimationFrame(r)); }), t); return p.screenshot({ type: 'jpeg', quality: mode === 'video' ? 96 : 80, optimizeForSpeed: true }); };
  if (mode === 'check') {
    console.log(await p.evaluate(() => { const r = { off: {}, broken: [...document.images].filter(m => !m.complete || !m.naturalWidth).map(m => m.src), fonts: ['400 40px "Instrument Serif"', 'italic 400 40px "Instrument Serif"', '500 20px Inter'].map(q => document.fonts.check(q)) }; const add = (k, t) => { (r.off[k] = r.off[k] || []).length < 3 && r.off[k].push(+t.toFixed(2)); }; const box = (e, k, t) => { const c = e.getBoundingClientRect(); if (c.width && (c.left < 0 || c.right > 1920 || c.top < 0 || c.bottom > 1080)) add(k, t); }; const seen = (e) => { for (let n = e; n && n.style; n = n.parentElement) { const s = getComputedStyle(n); if (s.visibility === 'hidden' || +s.opacity < .98 || s.display === 'none') return false; } return true; }; for (let f = 0; f < 70 * 20; f++) { const t = f / 20; render(t); for (const q of ['#lap .bezel', '#deck', '#ph .bezel', '#tx', '#mw', '#fin', '#vcard', '#vnm', '#vcat', '#vlist', '#lgM', '#lgS', '.ly', '.nd']) document.querySelectorAll(q).forEach(e => { if (!seen(e)) return; if (q === '#tx' || q === '#mw') { const g = document.createRange(); g.selectNodeContents(e); const c = g.getBoundingClientRect(); if (c.left < 40 || c.right > 1880) add(q, t); } else { box(e, q, t); if (q === '.ly') { const c = e.getBoundingClientRect(); if (c.top < 12 || c.bottom > 1068 || c.left < 840 || c.right > 1908) add('.ly-zone', t); } } }); } return JSON.stringify(r); })); console.log('errors', errs);
  } else if (mode === 'sheet') {
    const ts = list.split(',').map(Number), dir = out + '_f'; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true }); for (let i = 0; i < ts.length; i++) fs.writeFileSync(`${dir}/${String(i).padStart(3, '0')}.jpg`, await shot(ts[i]));
    execSync(`"${FF}" -y -loglevel error -framerate 1 -i "${dir}/%03d.jpg" -vf "scale=450:-1,tile=4x${Math.ceil(ts.length / 4)}" -frames:v 1 "${out}"`);
  } else {
    const f = spawn(FF, ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', FPS, '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-vf', 'scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
    const N = Math.round(DUR * FPS), t0 = Date.now(); for (let i = 0; i < N; i++) { const j = await shot(i / FPS); if (!f.stdin.write(j)) await new Promise(r => f.stdin.once('drain', r)); if (i % 300 === 0) console.log(i, '/', N, ((Date.now() - t0) / 1000 | 0) + 's'); }
    f.stdin.end(); await new Promise(r => f.on('close', r)); console.log('wrote', out);
  }
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
