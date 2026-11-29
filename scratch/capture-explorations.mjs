import { chromium } from 'playwright';
import path from 'path';

async function run() {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  });

  const page = await context.newPage();
  console.log('Navigating to http://localhost:3000/?exploration=true ...');
  await page.goto('http://localhost:3000/?exploration=true', { waitUntil: 'networkidle' });

  // 1. Direction A - Desktop
  // Click Direction A button
  await page.click('button:has-text("Direction A")');
  await page.waitForTimeout(500);

  // Capture Direction A Reviews
  const dirAReviews = page.locator('section').first();
  const dirAReviewsPath = path.resolve('C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/direction-a-reviews-desktop.png');
  await dirAReviews.screenshot({ path: dirAReviewsPath });
  console.log('Saved Direction A Reviews Desktop to', dirAReviewsPath);

  // Capture Direction A Marquee + Footer
  const dirAFooterContainer = page.locator('div.w-full.bg-white > footer, div.w-full.bg-white > div:has(.animate-marquee)');
  const dirAFooter = page.locator('div.w-full.bg-white footer');
  const dirAMarquee = page.locator('div.w-full.bg-white div:has(.animate-marquee)');
  
  const dirAFooterPath = path.resolve('C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/direction-a-footer-desktop.png');
  // Scroll into view of footer
  await dirAFooter.scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await dirAFooter.screenshot({ path: dirAFooterPath });
  console.log('Saved Direction A Footer Desktop to', dirAFooterPath);

  // 2. Direction B - Desktop
  await page.click('button:has-text("Direction B")');
  await page.waitForTimeout(500);

  // Capture Direction B Reviews
  const dirBReviews = page.locator('section').first();
  const dirBReviewsPath = path.resolve('C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/direction-b-reviews-desktop.png');
  await dirBReviews.screenshot({ path: dirBReviewsPath });
  console.log('Saved Direction B Reviews Desktop to', dirBReviewsPath);

  // Capture Direction B Footer
  const dirBFooter = page.locator('div.w-full.bg-\\[\\#F8F6F2\\] footer');
  const dirBFooterPath = path.resolve('C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/direction-b-footer-desktop.png');
  await dirBFooter.scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await dirBFooter.screenshot({ path: dirBFooterPath });
  console.log('Saved Direction B Footer Desktop to', dirBFooterPath);

  // 3. Mobile Viewport (390px)
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(500);

  // Direction A Mobile
  await page.click('button:has-text("Direction A")');
  await page.waitForTimeout(500);
  const dirAReviewsMobile = page.locator('section').first();
  const dirAReviewsMobilePath = path.resolve('C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/direction-a-reviews-mobile.png');
  await dirAReviewsMobile.screenshot({ path: dirAReviewsMobilePath });
  console.log('Saved Direction A Reviews Mobile to', dirAReviewsMobilePath);

  const dirAFooterMobile = page.locator('div.w-full.bg-white footer');
  const dirAFooterMobilePath = path.resolve('C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/direction-a-footer-mobile.png');
  await dirAFooterMobile.scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await dirAFooterMobile.screenshot({ path: dirAFooterMobilePath });
  console.log('Saved Direction A Footer Mobile to', dirAFooterMobilePath);

  // Direction B Mobile
  await page.click('button:has-text("Direction B")');
  await page.waitForTimeout(500);
  const dirBReviewsMobile = page.locator('section').first();
  const dirBReviewsMobilePath = path.resolve('C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/direction-b-reviews-mobile.png');
  await dirBReviewsMobile.screenshot({ path: dirBReviewsMobilePath });
  console.log('Saved Direction B Reviews Mobile to', dirBReviewsMobilePath);

  const dirBFooterMobile = page.locator('div.w-full.bg-\\[\\#F8F6F2\\] footer');
  const dirBFooterMobilePath = path.resolve('C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/direction-b-footer-mobile.png');
  await dirBFooterMobile.scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await dirBFooterMobile.screenshot({ path: dirBFooterMobilePath });
  console.log('Saved Direction B Footer Mobile to', dirBFooterMobilePath);

  await browser.close();
  console.log('All exploration captures complete!');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
