const fs = require('fs');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe' });
  const page = await browser.newPage({ viewport: { width: 1200, height: 800 } });
  
  const files = [
    'public/assets/version02/cinematic/control-panel.webp',
    'public/assets/version02/cinematic/motor.webp',
    'public/assets/version02/cinematic/blade-closeup.webp',
    'public/assets/version02/cinematic/feature-lock.webp',
    'public/assets/version02/cinematic/feature-cooling.webp',
  ];
  const results = [];
  for (const p of files) {
    const b64 = fs.readFileSync(p).toString('base64');
    await page.setContent(`<img id="img" src="data:image/webp;base64,${b64}" />`);
    const size = await page.evaluate(() => {
      const img = document.getElementById('img');
      return { w: img.naturalWidth, h: img.naturalHeight };
    });
    results.push({ p, size });
  }
  console.log('Cinematic feature files:', results);
  await browser.close();
})();
