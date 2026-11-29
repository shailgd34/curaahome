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
    // Let's sample the image title or text area if possible
    console.log('Checked file exists:', f);
  }
  await browser.close();
})();
