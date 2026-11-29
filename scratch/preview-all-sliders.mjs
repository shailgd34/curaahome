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

  // Create an HTML page that displays each image with its filename and renders it so we can inspect
  let html = `<!DOCTYPE html><html><body>`;
  for (const f of files) {
    html += `<h2>${f}</h2><img src="file:///E:/curaahome/public/assets/story/${f}" style="max-width:800px;display:block;margin-bottom:20px;" />`;
  }
  html += `</body></html>`;

  await page.setContent(html);
  await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/all-slider-images-preview.png', fullPage: true });
  console.log('Saved all-slider-images-preview.png');
  await browser.close();
})();
