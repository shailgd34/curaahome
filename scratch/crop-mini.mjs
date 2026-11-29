import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1464, height: 600 } });

  // Let's inspect the files by taking screenshots with text highlighted or checking text
  const files = [
    'slider1-1.webp', 'slider1-2.webp', 'slider1-3.webp',
    'slider2-1.webp', 'slider2-2.webp', 'slider2-3.webp',
    'slider3-1.webp', 'slider3-2.webp',
    'slider4-1.webp', 'slider4-2.webp',
    'slider5-1.webp', 'slider5-2.webp',
    'imageTop.webp', 'sliderThird.webp', 'lastSlider.webp'
  ];

  for (const f of files) {
    await page.goto(`file:///E:/curaahome/public/assets/story/${f}`);
    // Let's save a clear 400x200 crop of the main visual area
    await page.screenshot({
      path: `C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/mini-${f}.png`,
      clip: { x: 0, y: 0, width: 732, height: 300 }
    });
  }

  console.log('Saved all mini crops.');
  await browser.close();
})();
