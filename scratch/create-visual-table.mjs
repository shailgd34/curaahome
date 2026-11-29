import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1400, height: 1800 } });

  // Let's create an HTML visual table with each image name, aspect ratio, and a rendered thumbnail
  const groups = [
    { title: 'Top / First Image', items: ['sliderThird.webp', 'imageTop.webp'] },
    { title: 'Slider 1', items: ['slider1-1.webp', 'slider1-2.webp', 'slider1-3.webp'] },
    { title: 'Slider 2', items: ['slider2-1.webp', 'slider2-2.webp', 'slider2-3.webp'] },
    { title: 'Slider 3', items: ['slider3-1.webp', 'slider3-2.webp'] },
    { title: 'Slider 4', items: ['slider4-1.webp', 'slider4-2.webp'] },
    { title: 'Slider 5', items: ['slider5-1.webp', 'slider5-2.webp'] },
    { title: 'Last Slider', items: ['lastSlider.webp'] },
  ];

  let html = `<!DOCTYPE html><html><head><style>
    body { background: #f4f4f5; font-family: sans-serif; padding: 20px; color: #18181b; }
    h2 { margin: 20px 0 10px; font-size: 16px; border-bottom: 2px solid #e4e4e7; padding-bottom: 4px; }
    .row { display: flex; gap: 16px; margin-bottom: 20px; }
    .card { background: #fff; padding: 10px; border-radius: 8px; border: 1px solid #e4e4e7; flex: 1; }
    img { width: 100%; height: auto; display: block; border-radius: 4px; border: 1px solid #eee; }
    .name { font-size: 12px; font-weight: bold; margin-bottom: 6px; }
  </style></head><body>`;

  for (const g of groups) {
    html += `<h2>${g.title}</h2><div class="row">`;
    for (const item of g.items) {
      html += `<div class="card"><div class="name">${item}</div><img src="file:///E:/curaahome/public/assets/story/${item}" /></div>`;
    }
    html += `</div>`;
  }
  html += `</body></html>`;

  await page.setContent(html);
  await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/sliders-visual-table.png', fullPage: true });
  console.log('Saved sliders-visual-table.png');
  await browser.close();
})();
