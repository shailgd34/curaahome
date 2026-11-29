import { chromium } from 'playwright';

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

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage();

  console.log('--- IMAGES ANALYSIS ---');
  for (const f of files) {
    await page.goto(`file:///E:/curaahome/public/assets/story/${f}`);
    // Let's get canvas context to sample
    const sample = await page.evaluate(async () => {
      const img = document.querySelector('img');
      const c = document.createElement('canvas');
      c.width = img.naturalWidth;
      c.height = img.naturalHeight;
      const ctx = c.getContext('2d');
      ctx.drawImage(img, 0, 0);
      
      // Let's sample 5 points across the image
      const p1 = ctx.getImageData(50, 50, 1, 1).data;
      const p2 = ctx.getImageData(Math.floor(c.width/2), Math.floor(c.height/2), 1, 1).data;
      const p3 = ctx.getImageData(c.width - 50, c.height - 50, 1, 1).data;
      return {
        dims: `${c.width}x${c.height}`,
        corners: `rgb(${p1[0]},${p1[1]},${p1[2]}) / rgb(${p3[0]},${p3[1]},${p3[2]})`
      };
    });
    console.log(f.padEnd(18), sample.dims, sample.corners);
  }
  await browser.close();
})();
