import { chromium } from 'playwright';
import path from 'path';

async function run() {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);

  const outDir = 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6';

  // Hide floating typography controller
  await page.evaluate(() => {
    const ctrl = document.querySelector('#typography-controller');
    if (ctrl) ctrl.style.display = 'none';
  });

  // Scroll to show navigation + the red banner + the video section header
  // Scroll down by 1400px
  await page.evaluate(() => window.scrollTo(0, 1550));
  await page.waitForTimeout(400);

  const verifiedPath = path.join(outDir, 'exact-user-region-alignment.png');
  await page.screenshot({ path: verifiedPath, fullPage: false });
  console.log('Saved exact user region alignment screenshot to', verifiedPath);

  await browser.close();
}

run().catch(console.error);
