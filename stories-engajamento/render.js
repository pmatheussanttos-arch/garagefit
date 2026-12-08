const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  for (const f of ['s1-enquete','s2-quiz','s3-slider']) {
    await p.goto('file://' + path.resolve(__dirname, f + '.html'));
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.resolve(__dirname, f + '.png') });
  }
  await b.close();
})();
