import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1464, height: 600 } });

  const mapping = [
    { name: 'imageTop.webp', path: 'imageTop.webp' },
    { name: 'sliderThird.webp', path: 'sliderThird.webp' },
    { name: 'slider1-1.webp', path: 'slider1-1.webp' },
    { name: 'slider1-2.webp', path: 'slider1-2.webp' },
    { name: 'slider1-3.webp', path: 'slider1-3.webp' },
    { name: 'slider2-1.webp', path: 'slider2-1.webp' },
    { name: 'slider2-2.webp', path: 'slider2-2.webp' },
    { name: 'slider2-3.webp', path: 'slider2-3.webp' },
    { name: 'slider3-1.webp', path: 'slider3-1.webp' },
    { name: 'slider3-2.webp', path: 'slider3-2.webp' },
    { name: 'slider4-1.webp', path: 'slider4-1.webp' },
    { name: 'slider4-2.webp', path: 'slider4-2.webp' },
    { name: 'slider5-1.webp', path: 'slider5-1.webp' },
    { name: 'slider5-2.webp', path: 'slider5-2.webp' },
    { name: 'lastSlider.webp', path: 'lastSlider.webp' },
  ];

  console.log('Mapping initialized');
  await browser.close();
})();
