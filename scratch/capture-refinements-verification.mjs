import { chromium } from 'playwright';
import path from 'path';

async function run() {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  });

  const page = await context.newPage();
  console.log('Navigating to http://localhost:3000/ ...');
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  const outDir = 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6';

  // Helper to hide sticky / fixed headers & typography controller while shooting clean sections
  const hideFixed = async () => {
    await page.evaluate(() => {
      document.querySelectorAll('#typography-controller').forEach(el => {
        el.setAttribute('data-prev-disp', el.style.display);
        el.style.display = 'none';
      });
    });
  };

  const showFixed = async () => {
    await page.evaluate(() => {
      document.querySelectorAll('#typography-controller').forEach(el => {
        el.style.display = el.getAttribute('data-prev-disp') || '';
        el.removeAttribute('data-prev-disp');
      });
    });
  };

  await hideFixed();

  // 1. Navigation Tabs Alignment (Capture nav + top of editorial grid below it)
  const navEl = page.locator('nav[aria-label="Product Sections Navigation"]');
  if (await navEl.count() > 0) {
    await navEl.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    // Take a shot showing nav tabs and the banner below it to verify horizontal alignment
    const navAlignmentPath = path.join(outDir, 'nav-tabs-alignment.png');
    // Screenshot a region spanning the nav and the content directly below
    const boundingBox = await navEl.boundingBox();
    if (boundingBox) {
      await page.screenshot({
        path: navAlignmentPath,
        clip: {
          x: 0,
          y: Math.max(0, boundingBox.y - 20),
          width: 1440,
          height: 380,
        },
      });
      console.log('Saved Nav Alignment screenshot to', navAlignmentPath);
    }
  }

  // 2. See It in Action (4 full cards + 5th half card)
  const videoSec = page.locator('#videos');
  if (await videoSec.count() > 0) {
    await videoSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    const videoPath = path.join(outDir, 'see-it-in-action-4-5-cards.png');
    await videoSec.screenshot({ path: videoPath });
    console.log('Saved Video Carousel screenshot to', videoPath);
  }

  // 3. Technical Specifications
  const specsSec = page.locator('#specifications');
  if (await specsSec.count() > 0) {
    await specsSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    const specsPath = path.join(outDir, 'specs-refinement-desktop.png');
    await specsSec.screenshot({ path: specsPath });
    console.log('Saved Technical Specifications screenshot to', specsPath);
  }

  // 4. Footer (Verified width + love icon removed)
  const footerSec = page.locator('footer');
  if (await footerSec.count() > 0) {
    await footerSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    const footerPath = path.join(outDir, 'footer-verified-width.png');
    await footerSec.screenshot({ path: footerPath });
    console.log('Saved Footer screenshot to', footerPath);
  }

  // 5. Mobile (390px)
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(600);

  if (await navEl.count() > 0) {
    await navEl.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    const mobileNavPath = path.join(outDir, 'mobile-nav-alignment.png');
    await navEl.screenshot({ path: mobileNavPath });
    console.log('Saved Mobile Nav screenshot to', mobileNavPath);
  }

  if (await videoSec.count() > 0) {
    await videoSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    const mobileVideoPath = path.join(outDir, 'mobile-see-it-in-action.png');
    await videoSec.screenshot({ path: mobileVideoPath });
    console.log('Saved Mobile Video screenshot to', mobileVideoPath);
  }

  if (await specsSec.count() > 0) {
    await specsSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    const mobileSpecsPath = path.join(outDir, 'specs-refinement-mobile.png');
    await specsSec.screenshot({ path: mobileSpecsPath });
    console.log('Saved Mobile Specs screenshot to', mobileSpecsPath);
  }

  await showFixed();
  await browser.close();
  console.log('All verification captures completed!');
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
