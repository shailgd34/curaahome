const fs = require('fs');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe' });
  const page = await browser.newPage({ viewport: { width: 1200, height: 800 } });
  
  const files = ['slider1-1.webp', 'slider2-1.webp', 'slider3-1.webp', 'slider4-1.webp', 'slider5-1.webp'];
  const results = [];
  for (const f of files) {
    const p = 'public/assets/version02/' + f;
    const b64 = fs.readFileSync(p).toString('base64');
    await page.setContent(`<img id="img" src="data:image/webp;base64,${b64}" />`);
    const size = await page.evaluate(() => {
      const img = document.getElementById('img');
      return { w: img.naturalWidth, h: img.naturalHeight };
    });
    results.push({ f, size });
  }
  console.log('Sliders:', results);
  await browser.close();
})();
