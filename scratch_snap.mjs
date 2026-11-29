import { chromium } from 'playwright';

async function main() {
  const browser = await chromium.launch({ channel: 'chrome' });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3000/#v2', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  // Capture Performance section
  const perfSection = await page.locator('section').filter({ hasText: 'Beast Motor' }).first();
  if (await perfSection.count() > 0) {
    await perfSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/current_perf_section.png' });
  }

  // Capture Chef section
  const chefSection = await page.locator('section').filter({ hasText: 'Sanjyot Keer' }).first();
  if (await chefSection.count() > 0) {
    await chefSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/current_chef_section.png' });
  }

  await browser.close();
  console.log('Screenshots captured successfully');
}

main().catch(console.error);
