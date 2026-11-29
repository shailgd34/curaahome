import { chromium } from 'playwright';
import path from 'path';

async function run() {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);

  const outDir = 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6';

  // 1. Header + Hero + Navigation Alignment
  const shot1 = path.join(outDir, 'header-hero-nav-alignment.png');
  await page.screenshot({
    path: shot1,
    clip: { x: 0, y: 0, width: 1440, height: 850 }
  });
  console.log('Saved Header+Hero+Nav alignment to', shot1);

  // 2. Navigation + Storytelling Banner + Videos
  await page.evaluate(() => window.scrollTo(0, 1400));
  await page.waitForTimeout(400);
  const shot2 = path.join(outDir, 'nav-story-videos-alignment.png');
  await page.screenshot({
    path: shot2,
    clip: { x: 0, y: 0, width: 1440, height: 900 }
  });
  console.log('Saved Nav+Story+Videos alignment to', shot2);

  // 3. Specs + Reviews + Footer
  const specsSec = page.locator('#specifications');
  await specsSec.scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  const shot3 = path.join(outDir, 'specs-reviews-alignment.png');
  await page.screenshot({
    path: shot3,
    clip: { x: 0, y: 0, width: 1440, height: 900 }
  });
  console.log('Saved Specs+Reviews alignment to', shot3);

  // 4. Footer
  const footerSec = page.locator('footer');
  await footerSec.scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  const shot4 = path.join(outDir, 'footer-header-width-alignment.png');
  await footerSec.screenshot({ path: shot4 });
  console.log('Saved Footer alignment to', shot4);

  await browser.close();
}

run().catch(console.error);
