const puppeteer = require('./node_modules/puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
  const p = await b.newPage(); const cdp = await p.target().createCDPSession();
  await cdp.send('Network.enable'); await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 2e5, uploadThroughput: 9e4 }); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await p.setViewport({ width: 390, height: 844, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
  await p.evaluateOnNewDocument(() => { window.__l = []; new PerformanceObserver((l) => l.getEntries().forEach((e) => window.__l.push([Math.round(e.startTime), e.element ? e.element.tagName + '.' + e.element.className + ' ' + (e.url || '').split('/').pop() : e.url]))).observe({ type: 'largest-contentful-paint', buffered: true }); });
  await p.goto(process.argv[2], { waitUntil: 'load', timeout: 90000 }); await new Promise((r) => setTimeout(r, 5000));
  console.log(JSON.stringify(await p.evaluate(() => ({ lcp: window.__l, res: performance.getEntriesByType('resource').map((r) => [r.name.split('/').pop().slice(0, 40), Math.round(r.startTime), Math.round(r.responseEnd), Math.round(r.transferSize / 1024)]) })), null, 0));
  await b.close();
})();
