import { chromium } from 'playwright';

async function main() {
  const browser = await chromium.launch({ channel: 'chrome' });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3000/#v2', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  // 1. Capture Hero with Cüraa Pay Later and closed Details accordion
  const payLater = await page.locator('text=cüraa').first();
  if (payLater) {
    await payLater.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/verify_final_hero.png' });
  }

  // 2. Capture Anatomy section with compact spec lines
  const anatomy = await page.$('#anatomy');
  if (anatomy) {
    await anatomy.scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/verify_final_anatomy.png' });
  }

  // 3. Capture Reviews to Trust Banner gap
  const reviewCta = await page.locator('text=Own a Cüraa BlendLab Pro 2.0?').first();
  if (reviewCta) {
    await reviewCta.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/verify_final_reviews_gap.png' });
  }

  // 4. Capture FAQ section with #F8F6F2 background and big bold heading
  const faq = await page.$('#faq');
  if (faq) {
    await faq.scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/verify_final_faq.png' });
  }

  await browser.close();
  console.log('All final verification screenshots captured.');
}

main().catch(console.error);
