import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1464, height: 600 } });

  // Let's print out what is in each image:
  // In each image, the text is on the left or center or right.
  // We can write a quick script that crops the text areas and saves them
  const list = [
    'imageTop.webp', 'sliderThird.webp', 'slider1-1.webp', 'slider1-2.webp', 'slider1-3.webp',
    'slider2-1.webp', 'slider2-2.webp', 'slider2-3.webp', 'slider3-1.webp', 'slider3-2.webp',
    'slider4-1.webp', 'slider4-2.webp', 'slider5-1.webp', 'slider5-2.webp', 'lastSlider.webp'
  ];

  console.log('Total files to map:', list.length);
  await browser.close();
})();
