import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1464, height: 800 } });

  // Let's create an HTML report that inspects each image's text or visual content
  const files = [
    'slider1-1.webp', 'slider1-2.webp', 'slider1-3.webp',
    'slider2-1.webp', 'slider2-2.webp', 'slider2-3.webp',
    'slider3-1.webp', 'slider3-2.webp',
    'slider4-1.webp', 'slider4-2.webp',
    'slider5-1.webp', 'slider5-2.webp',
    'lastSlider.webp', 'imageTop.webp', 'sliderThird.webp'
  ];

  for (const f of files) {
    await page.goto(`file:///E:/curaahome/public/assets/story/${f}`);
    // Check if image loads cleanly
    const isLoaded = await page.evaluate(() => {
      const img = document.querySelector('img');
      return img && img.naturalWidth > 0;
    });
    console.log(f, isLoaded ? 'LOADED' : 'FAILED');
  }

  await browser.close();
})();
