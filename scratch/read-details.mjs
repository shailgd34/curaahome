import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1464, height: 800 } });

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

  console.log('--- DETAILED IMAGE PROPERTIES ---');
  for (const f of files) {
    await page.goto(`file:///E:/curaahome/public/assets/story/${f}`);
    const details = await page.evaluate(async (filename) => {
      const img = document.querySelector('img');
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);

      // Check average brightness across 4 quadrants
      const q1 = ctx.getImageData(0, 0, Math.floor(canvas.width/2), Math.floor(canvas.height/2)).data;
      let totalB = 0;
      for (let i = 0; i < q1.length; i += 40) {
        totalB += (q1[i] + q1[i+1] + q1[i+2]) / 3;
      }
      const avgBrightness = Math.round(totalB / (q1.length / 40));

      return {
        filename,
        w: canvas.width,
        h: canvas.height,
        ratio: (canvas.width / canvas.height).toFixed(2),
        brightness: avgBrightness
      };
    }, f);
    console.log(details);
  }

  await browser.close();
})();
