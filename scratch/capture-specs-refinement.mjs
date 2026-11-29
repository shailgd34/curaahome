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
      document.querySelectorAll('.sticky, .fixed, #typography-controller').forEach(el => {
        el.setAttribute('data-prev-disp', el.style.display);
        el.style.display = 'none';
      });
    });
  };

  const showFixed = async () => {
    await page.evaluate(() => {
      document.querySelectorAll('.sticky, .fixed, #typography-controller').forEach(el => {
        el.style.display = el.getAttribute('data-prev-disp') || '';
        el.removeAttribute('data-prev-disp');
      });
    });
  };

  // 1. Capture Desktop (1440px)
  const specsSec = page.locator('#specifications');
  if (await specsSec.count() > 0) {
    await hideFixed();
    await specsSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    const desktopPath = path.join(outDir, 'specs-refinement-desktop.png');
    await specsSec.screenshot({ path: desktopPath });
    console.log('Saved Desktop Specifications to', desktopPath);
    await showFixed();
  }

  // 2. Capture Mobile (390px)
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(600);
  if (await specsSec.count() > 0) {
    await hideFixed();
    await specsSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    const mobilePath = path.join(outDir, 'specs-refinement-mobile.png');
    await specsSec.screenshot({ path: mobilePath });
    console.log('Saved Mobile Specifications to', mobilePath);
    await showFixed();
  }

  await browser.close();
  console.log('Specifications captures complete!');
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
