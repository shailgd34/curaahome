import { chromium } from 'playwright';
import path from 'path';

async function run() {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  });

  const page = await context.newPage();
  console.log('Navigating to http://localhost:3000/...');
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' });

  // Helper to hide sticky fixed headers while screenshotting sections
  const hideFixed = async () => {
    await page.evaluate(() => {
      document.querySelectorAll('.sticky, .fixed').forEach(el => {
        el.setAttribute('data-prev-disp', el.style.display);
        el.style.display = 'none';
      });
    });
  };

  const showFixed = async () => {
    await page.evaluate(() => {
      document.querySelectorAll('.sticky, .fixed').forEach(el => {
        el.style.display = el.getAttribute('data-prev-disp') || '';
        el.removeAttribute('data-prev-disp');
      });
    });
  };

  // 1. See It In Action (Carousel)
  const videoSec = page.locator('#videos');
  if (await videoSec.count() > 0) {
    await hideFixed();
    await videoSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    const videoPath = path.resolve('C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/see-it-in-action-carousel.png');
    await videoSec.screenshot({ path: videoPath });
    console.log('Saved See It In Action screenshot to', videoPath);
    await showFixed();
  }

  // 2. Tabbed Specifications
  const specsSec = page.locator('#specifications');
  if (await specsSec.count() > 0) {
    await hideFixed();
    await specsSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    const specsPath = path.resolve('C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/product-tabs-specifications.png');
    await specsSec.screenshot({ path: specsPath });
    console.log('Saved Specifications screenshot to', specsPath);
    await showFixed();
  }

  // 3. Customer Reviews
  const reviewsSec = page.locator('#reviews');
  if (await reviewsSec.count() > 0) {
    await hideFixed();
    await reviewsSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    const reviewsPath = path.resolve('C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/product-reviews.png');
    await reviewsSec.screenshot({ path: reviewsPath });
    console.log('Saved Reviews screenshot to', reviewsPath);
    await showFixed();
  }

  // 4. FAQ Section
  const faqSec = page.locator('#faqs');
  if (await faqSec.count() > 0) {
    await hideFixed();
    await faqSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    const faqPath = path.resolve('C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/product-faqs.png');
    await faqSec.screenshot({ path: faqPath });
    console.log('Saved FAQ screenshot to', faqPath);
    await showFixed();
  }

  // 5. Dark Footer
  const footerSec = page.locator('footer');
  if (await footerSec.count() > 0) {
    await hideFixed();
    await footerSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    const footerPath = path.resolve('C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/dark-footer-desktop.png');
    await footerSec.screenshot({ path: footerPath });
    console.log('Saved Dark Footer screenshot to', footerPath);
    await showFixed();
  }

  // 6. Mobile View (390px)
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(500);

  if (await reviewsSec.count() > 0) {
    await hideFixed();
    await reviewsSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    const reviewsMobilePath = path.resolve('C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/product-reviews-mobile.png');
    await reviewsSec.screenshot({ path: reviewsMobilePath });
    console.log('Saved Mobile Reviews screenshot to', reviewsMobilePath);
    await showFixed();
  }

  if (await footerSec.count() > 0) {
    await hideFixed();
    await footerSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    const footerMobilePath = path.resolve('C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/dark-footer-mobile.png');
    await footerSec.screenshot({ path: footerMobilePath });
    console.log('Saved Mobile Footer screenshot to', footerMobilePath);
    await showFixed();
  }

  await browser.close();
  console.log('Verification finished successfully!');
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
