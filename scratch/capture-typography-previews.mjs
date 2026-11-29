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

  // 1. Capture Side-by-Side Specimen Modal
  console.log('Opening Side-by-Side Specimen modal...');
  await page.click('#btn-font-compare');
  await page.waitForTimeout(600);
  const modal = page.locator('[role="dialog"]');
  if (await modal.count() > 0) {
    const specimenPath = path.join(outDir, 'typography-specimen-comparison.png');
    await modal.screenshot({ path: specimenPath });
    console.log('Saved Side-by-Side Specimen screenshot to', specimenPath);
    // Close modal
    await page.keyboard.press('Escape');
    await page.waitForTimeout(400);
  }

  // Function to switch font on live page
  const setFont = async (fontName) => {
    console.log(`Setting global heading font to: ${fontName}`);
    await page.evaluate((f) => {
      document.documentElement.style.setProperty('--font-heading', `"${f}", sans-serif`);
    }, fontName);
    await page.waitForTimeout(500);
  };

  // --- OPTION A: CABINET GROTESK ---
  await setFont('Cabinet Grotesk');

  // Hero Section
  const heroPurchase = page.locator('main > div:first-child, #product-hero, section:first-of-type');
  await hideFixed();
  await page.locator('h1').scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  const heroCabinetPath = path.join(outDir, 'hero-typography-cabinet.png');
  // Capture purchase info block
  const purchaseInfo = page.locator('h1').locator('xpath=ancestor::div[contains(@class, "flex-col") or contains(@class, "space-y")][1]');
  if (await purchaseInfo.count() > 0) {
    await purchaseInfo.screenshot({ path: heroCabinetPath });
  } else {
    await page.locator('h1').screenshot({ path: heroCabinetPath });
  }
  console.log('Saved Hero Cabinet Grotesk to', heroCabinetPath);

  // Reviews Section
  const reviewsSec = page.locator('#reviews');
  if (await reviewsSec.count() > 0) {
    await reviewsSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    const reviewsCabinetPath = path.join(outDir, 'reviews-typography-cabinet.png');
    await reviewsSec.screenshot({ path: reviewsCabinetPath });
    console.log('Saved Reviews Cabinet Grotesk to', reviewsCabinetPath);
  }

  // Specifications Section
  const specsSec = page.locator('#specifications');
  if (await specsSec.count() > 0) {
    await specsSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    const specsCabinetPath = path.join(outDir, 'specs-typography-cabinet.png');
    await specsSec.screenshot({ path: specsCabinetPath });
    console.log('Saved Specs Cabinet Grotesk to', specsCabinetPath);
  }

  await showFixed();

  // --- OPTION B: BRICOLAGE GROTESQUE ---
  await setFont('Bricolage Grotesque');
  await hideFixed();

  // Hero Section
  await page.locator('h1').scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  const heroBricolagePath = path.join(outDir, 'hero-typography-bricolage.png');
  if (await purchaseInfo.count() > 0) {
    await purchaseInfo.screenshot({ path: heroBricolagePath });
  } else {
    await page.locator('h1').screenshot({ path: heroBricolagePath });
  }
  console.log('Saved Hero Bricolage Grotesque to', heroBricolagePath);

  // Reviews Section
  if (await reviewsSec.count() > 0) {
    await reviewsSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    const reviewsBricolagePath = path.join(outDir, 'reviews-typography-bricolage.png');
    await reviewsSec.screenshot({ path: reviewsBricolagePath });
    console.log('Saved Reviews Bricolage Grotesque to', reviewsBricolagePath);
  }

  // Specifications Section
  if (await specsSec.count() > 0) {
    await specsSec.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    const specsBricolagePath = path.join(outDir, 'specs-typography-bricolage.png');
    await specsSec.screenshot({ path: specsBricolagePath });
    console.log('Saved Specs Bricolage Grotesque to', specsBricolagePath);
  }

  // Reset back to recommended Cabinet Grotesk
  await setFont('Cabinet Grotesk');
  await showFixed();

  await browser.close();
  console.log('Typography exploration captures complete!');
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
