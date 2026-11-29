import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1464, height: 1200 } });

  await page.goto('file:///E:/curaahome/public/assets/story/sliderThird.webp');
  await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/crop-sliderThird-top.png', clip: { x: 0, y: 0, width: 1464, height: 600 } });
  await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/crop-sliderThird-bottom.png', clip: { x: 0, y: 600, width: 1464, height: 600 } });

  await page.goto('file:///E:/curaahome/public/assets/story/imageTop.webp');
  await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/crop-imageTop.png', clip: { x: 0, y: 0, width: 1464, height: 600 } });

  console.log('Saved crops of sliderThird and imageTop');
  await browser.close();
})();
