import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1464, height: 600 } });

  // Let's inspect the files and print their titles/content by inspecting specific regions
  const files = [
    'imageTop.webp',
    'sliderThird.webp',
    'slider1-1.webp', 'slider1-2.webp', 'slider1-3.webp',
    'slider2-1.webp', 'slider2-2.webp', 'slider2-3.webp',
    'slider3-1.webp', 'slider3-2.webp',
    'slider4-1.webp', 'slider4-2.webp',
    'slider5-1.webp', 'slider5-2.webp',
    'lastSlider.webp'
  ];

  for (const f of files) {
    await page.goto(`file:///E:/curaahome/public/assets/story/${f}`);
    // Let's capture a small preview of the left side (where headings usually are)
    await page.screenshot({
      path: `C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/left-${f}.png`,
      clip: { x: 0, y: 0, width: 600, height: 400 }
    });
  }

  console.log('Saved left crops for text inspection!');
  await browser.close();
})();
