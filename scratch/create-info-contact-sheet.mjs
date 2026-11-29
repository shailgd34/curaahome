import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1400, height: 2600 } });

  const files = [
    'imageTop.webp', 'sliderThird.webp',
    'slider1-1.webp', 'slider1-2.webp', 'slider1-3.webp',
    'slider2-1.webp', 'slider2-2.webp', 'slider2-3.webp',
    'slider3-1.webp', 'slider3-2.webp',
    'slider4-1.webp', 'slider4-2.webp',
    'slider5-1.webp', 'slider5-2.webp',
    'lastSlider.webp'
  ];

  let html = `<!DOCTYPE html><html><body style="background:#111;color:#fff;font-family:sans-serif;padding:20px;"><div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;">`;
  for (const f of files) {
    html += `<div style="background:#222;padding:10px;border-radius:8px;">
      <h3 style="margin:0 0 8px 0;font-size:14px;color:#f43f5e;">${f}</h3>
      <img src="file:///C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/info-${f}.png" style="width:100%;height:auto;display:block;border-radius:4px;" />
    </div>`;
  }
  html += `</div></body></html>`;

  await page.setContent(html);
  await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/all-info-contact-sheet.png', fullPage: true });
  console.log('Saved all-info-contact-sheet.png');
  await browser.close();
})();
