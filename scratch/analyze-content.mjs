import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage();

  // Let's create an analysis report of each image
  const files = [
    'imageTop.webp',
    'sliderThird.webp',
    'lastSlider.webp',
    'slider1-1.webp', 'slider1-2.webp', 'slider1-3.webp',
    'slider2-1.webp', 'slider2-2.webp', 'slider2-3.webp',
    'slider3-1.webp', 'slider3-2.webp',
    'slider4-1.webp', 'slider4-2.webp',
    'slider5-1.webp', 'slider5-2.webp'
  ];

  console.log('Images ready for mapping.');
  await browser.close();
})();
