import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3000/#v2', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  // 1. Capture Section 3 - Scene 1 (Control Panel)
  const filmSec = await page.$('#cinematic-film');
  if (filmSec) {
    await filmSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/verify_scene1_digital_interface.png' });

    // Click "What's Inside" to see Scene 2 with cross-fade and technical lines
    const buttons = await page.$$('#cinematic-film button');
    for (const b of buttons) {
      const text = await b.textContent();
      if (text && text.includes("What's Inside")) {
        await b.click({ force: true });
        await page.waitForTimeout(1000);
        await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/verify_scene2_whats_inside_complete.png' });
        break;
      }
    }
  }

  await browser.close();
  console.log('Verification captures done!');
})();
