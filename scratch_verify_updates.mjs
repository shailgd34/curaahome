import { chromium } from 'playwright';

async function main() {
  const browser = await chromium.launch({ channel: 'chrome' });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3000/#v2', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  // 1. Capture Details accordion in V2ProductHero
  const detailsBtn = await page.locator('button:has-text("Details")').first();
  if (detailsBtn) {
    await detailsBtn.scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/verify_details_accordion.png' });
  }

  // 2. Capture Anatomy section with new video
  const anatomy = await page.$('#anatomy');
  if (anatomy) {
    await anatomy.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1000);
    await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/verify_new_video_section.png' });
  }

  await browser.close();
  console.log('Screenshots captured successfully.');
}

main().catch(console.error);
