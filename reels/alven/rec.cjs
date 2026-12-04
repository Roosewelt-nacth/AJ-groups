// Alven film recorder. The page draws only through window.__render(t), so each frame is exact.
// usage:
//   node rec.cjs sheet <out.jpg> t1,t2,...          contact sheet (quarter size), plus <out>-<t>.jpg full frames with --full
//   node rec.cjs video <out.mp4> [fps=60] [from] [to]
// needs the repo served at http://localhost:5173/
const puppeteer = require('../rec/node_modules/puppeteer-core');
const fs = require('fs'), path = require('path');
const [, , MODE, OUT, A3, A4, A5] = process.argv;
const PAGE = (process.env.FILM || 'http://localhost:5173/reels/alven/film.html') + '?rec';
const W = 1080, H = 1920, CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';

(async () => {
  const t0 = Date.now();
  const b = await puppeteer.launch({ executablePath: CHROME, headless: true, protocolTimeout: 900000, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--enable-gpu-rasterization', '--enable-unsafe-swiftshader', '--hide-scrollbars', '--force-device-scale-factor=1'] });
  try {
    const p = await b.newPage();
    await p.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
    p.on('pageerror', e => console.log('[pageerror]', e.message));
    p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') console.log('[console]', m.text()); });
    await p.goto(PAGE, { waitUntil: 'load' });
    await p.waitForFunction(() => window.__built === true, { timeout: 30000 });
    const frame = async t => { await p.evaluate(t => window.__render(t), t); await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))); return p.screenshot({ type: 'jpeg', quality: 95, optimizeForSpeed: true, encoding: 'base64' }); };
    if (MODE === 'sheet') {
      const ts = A3.split(',').map(Number), shots = [];
      for (const t of ts) shots.push([t, await frame(t)]);
      if (A4 === '--full') for (const [t, d] of shots) fs.writeFileSync(OUT.replace(/\.jpg$/, `-${t}.jpg`), Buffer.from(d, 'base64'));
      const cols = Math.min(8, ts.length), rows = Math.ceil(ts.length / cols), s = await b.newPage();
      await s.setViewport({ width: cols * 246 + 6, height: rows * 460 + 6 });
      await s.setContent('<body style="margin:0;background:#222;color:#bbb;font:13px system-ui"><div id="g" style="display:grid;grid-template-columns:repeat(' + cols + ',240px);gap:6px;padding:6px">' +
        shots.map(([t, d]) => `<div><img src="data:image/jpeg;base64,${d}" style="width:240px;height:427px;display:block"><div>${t}s</div></div>`).join('') + '</div></body>');
      await (await s.$('#g')).screenshot({ path: OUT, type: 'jpeg', quality: 86 });
      console.log('sheet', ts.length, `${((Date.now() - t0) / 1000).toFixed(0)}s`);
      return;
    }
    // video: encode in the browser with WebCodecs + mp4-muxer
    const FPS = +A3 || 60, from = +A4 || 0, to = A5 ? +A5 : await p.evaluate(() => window.__dur);
    // pipe JPEG frames into ffmpeg (H.264, yuv420p, faststart)
    const { spawn } = require('child_process');
    fs.mkdirSync(path.dirname(OUT), { recursive: true });
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', OUT], { stdio: ['pipe', 'inherit', 'inherit'] });
    const done = new Promise((res, rej) => ff.on('close', c => c ? rej(new Error('ffmpeg exit ' + c)) : res()));
    const N = Math.round((to - from) * FPS);
    for (let i = 0; i < N; i++) {
      const buf = Buffer.from(await frame(from + i / FPS), 'base64');
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
      if (i % 120 === 0) console.log(`frame ${i}/${N} ${((Date.now() - t0) / 1000).toFixed(0)}s`);
    }
    ff.stdin.end(); await done;
    console.log('wrote', OUT, (fs.statSync(OUT).size / 1048576).toFixed(1) + ' MB', `${((Date.now() - t0) / 1000).toFixed(0)}s`);
  } finally { await b.close(); }
})().catch(e => { console.error('FAILED', e.message); process.exit(1); });
