import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1464, height: 600 } });

  const files = [
    'imageTop.webp', 'sliderThird.webp',
    'slider1-1.webp', 'slider1-2.webp', 'slider1-3.webp',
    'slider2-1.webp', 'slider2-2.webp', 'slider2-3.webp',
    'slider3-1.webp', 'slider3-2.webp',
    'slider4-1.webp', 'slider4-2.webp',
    'slider5-1.webp', 'slider5-2.webp',
    'lastSlider.webp'
  ];

  for (const f of files) {
    await page.goto(`file:///E:/curaahome/public/assets/story/${f}`);
    // Let's take a crop of the left 700px x 300px
    await page.screenshot({
      path: `C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/info-${f}.png`,
      clip: { x: 40, y: 40, width: 650, height: 350 }
    });
  }

  console.log('Saved info crops');
  await browser.close();
})();
