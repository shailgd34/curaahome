const { chromium } = require('playwright');
const fs = require('fs');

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
  const page = await browser.newPage({ viewport: { width: 1400, height: 2600 } });
  
  let html = `<!DOCTYPE html><html><head><style>
    body { background: #18181b; color: #fff; font-family: sans-serif; padding: 24px; }
    .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; }
    .item { background: #27272a; padding: 12px; border-radius: 8px; border: 1px solid #3f3f46; }
    img { width: 100%; height: auto; display: block; border-radius: 4px; }
    h3 { margin: 0 0 8px; font-size: 14px; font-family: monospace; color: #38bdf8; }
  </style></head><body><div class="grid">`;
  
  for (const f of files) {
    html += `<div class="item"><h3>${f}</h3><img src="file:///E:/curaahome/Images/${f}" /></div>`;
  }
  html += `</div></body></html>`;
  
  await page.setContent(html);
  await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/story-images-contact-sheet.png', fullPage: true });
  console.log('Contact sheet saved!');
  await browser.close();
})();
