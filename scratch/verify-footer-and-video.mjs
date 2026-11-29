import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function run() {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  });

  const page = await context.newPage();
  console.log('Navigating to http://localhost:3000/...');
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' });

  // 1. Capture See It in Action (Shorts) section (Desktop)
  const videoSection = page.locator('#videos');
  if (await videoSection.count() > 0) {
    await videoSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    const videoScreenshotPath = path.resolve('C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/see-it-in-action-desktop.png');
    await videoSection.screenshot({ path: videoScreenshotPath });
    console.log('Saved See It In Action desktop screenshot to', videoScreenshotPath);
  }

  // 2. Capture Footer section (Desktop) - clean, without header overlay
  const footerSection = page.locator('footer');
  if (await footerSection.count() > 0) {
    await page.evaluate(() => {
      const header = document.querySelector('header');
      if (header) header.style.display = 'none';
      const stickyNav = document.querySelector('nav');
      if (stickyNav) stickyNav.style.display = 'none';
    });
    await footerSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    const footerScreenshotPath = path.resolve('C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/footer-red-desktop.png');
    await footerSection.screenshot({ path: footerScreenshotPath });
    console.log('Saved Red Footer desktop screenshot to', footerScreenshotPath);
    await page.evaluate(() => {
      const header = document.querySelector('header');
      if (header) header.style.visibility = 'visible';
      const stickyNav = document.querySelector('nav');
      if (stickyNav) stickyNav.style.visibility = 'visible';
    });
  }

  // 3. Mobile Viewport (390px)
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(500);

  if (await videoSection.count() > 0) {
    await videoSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    const videoMobilePath = path.resolve('C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/see-it-in-action-mobile.png');
    await videoSection.screenshot({ path: videoMobilePath });
    console.log('Saved See It In Action mobile screenshot to', videoMobilePath);
  }

  if (await footerSection.count() > 0) {
    await page.evaluate(() => {
      document.querySelectorAll('.sticky, .fixed').forEach(el => {
        el.setAttribute('data-prev-disp', el.style.display);
        el.style.display = 'none';
      });
    });
    await footerSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    const footerMobilePath = path.resolve('C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/footer-red-mobile.png');
    await footerSection.screenshot({ path: footerMobilePath });
    console.log('Saved Red Footer mobile screenshot to', footerMobilePath);
    await page.evaluate(() => {
      document.querySelectorAll('.sticky, .fixed').forEach(el => {
        el.style.display = el.getAttribute('data-prev-disp') || '';
        el.removeAttribute('data-prev-disp');
      });
    });
  }

  // 4. Modal Test (Back to Desktop)
  await page.setViewportSize({ width: 1440, height: 900 });
  await videoSection.scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  const firstCard = videoSection.locator('[role="button"][aria-label^="Play"]').first();
  if (await firstCard.count() > 0) {
    await firstCard.click();
    await page.waitForTimeout(1000);
    const modalScreenshotPath = path.resolve('C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/video-modal-desktop.png');
    await page.screenshot({ path: modalScreenshotPath });
    console.log('Saved Video Modal screenshot to', modalScreenshotPath);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(400);
  }

  await browser.close();
  console.log('Verification run complete!');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
