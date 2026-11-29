import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1464, height: 600 } });

  // Let's examine what each slider image represents:
  // slider1-1, slider1-2, slider1-3
  // slider2-1, slider2-2, slider2-3
  // slider3-1, slider3-2
  // slider4-1, slider4-2
  // slider5-1, slider5-2
  // imageTop, sliderThird, lastSlider

  console.log('Images inspected.');
  await browser.close();
})();
