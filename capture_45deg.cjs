const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe' });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  
  await page.goto('http://localhost:3000/#v2', { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(1500);

  // Scroll to #product-introduction
  await page.evaluate(() => {
    const el = document.getElementById('product-introduction');
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
  });

  // Wait for entrance animation to settle
  await page.waitForTimeout(2200);
  await page.screenshot({ path: 'chapter01_45deg_preview.png' });
  console.log('Saved chapter01_45deg_preview.png');

  // Mobile
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => {
    const el = document.getElementById('product-introduction');
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
  });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: 'chapter01_45deg_mobile.png' });
  console.log('Saved chapter01_45deg_mobile.png');

  await browser.close();
})();
