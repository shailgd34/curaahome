import { chromium } from 'playwright';

async function main() {
  const browser = await chromium.launch({ channel: 'chrome' });

  // 1. Desktop 1440px - Assembled State
  {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto('http://localhost:3000/#v2', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1000);

    const section = await page.$('#anatomy');
    if (section) {
      await section.scrollIntoViewIfNeeded();
      await page.waitForTimeout(600);
      await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/verify_1440_assembled.png' });

      // Click Exploded button
      const explodedBtn = await page.locator('button:has-text("Exploded")').first();
      await explodedBtn.click();
      await page.waitForTimeout(1000);
      await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/verify_1440_exploded.png' });

      // Hover on Blending Jar button 01
      const btn01 = await page.locator('button:has-text("01")').first();
      await btn01.hover();
      await page.waitForTimeout(500);
      await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/verify_1440_hover_jar.png' });
    }
    await page.close();
  }

  // 2. Mobile 390px - Assembled & Exploded
  {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.goto('http://localhost:3000/#v2', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1000);

    const section = await page.$('#anatomy');
    if (section) {
      await section.scrollIntoViewIfNeeded();
      await page.waitForTimeout(600);
      await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/verify_390_assembled.png' });

      const explodedBtn = await page.locator('button:has-text("Exploded")').first();
      await explodedBtn.click();
      await page.waitForTimeout(1000);
      await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/verify_390_exploded.png' });
    }
    await page.close();
  }

  await browser.close();
  console.log('Verification screenshots captured successfully.');
}

main().catch(console.error);
