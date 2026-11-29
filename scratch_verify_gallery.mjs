import { chromium } from 'playwright';

async function main() {
  const browser = await chromium.launch({ channel: 'chrome' });

  // 1. Desktop 1440px
  {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto('http://localhost:3000/#v2', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1000);

    // Capture Anatomy / Tech Specs with Video
    const anatomy = await page.$('#anatomy');
    if (anatomy) {
      await anatomy.scrollIntoViewIfNeeded();
      await page.waitForTimeout(800);
      await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/verify_anatomy_video.png' });
    }

    // Capture Food Gallery (Default Panel 1 Active)
    const gallery = await page.$('#food-gallery');
    if (gallery) {
      await gallery.scrollIntoViewIfNeeded();
      await page.waitForTimeout(600);
      await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/verify_gallery_panel1.png' });

      // Click Panel 2 (Spice Mixes)
      const panel2 = await page.locator('#food-gallery div[role="button"]').nth(1);
      await panel2.click();
      await page.waitForTimeout(800);
      await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/verify_gallery_panel2.png' });

      // Click Panel 4 (Chutneys & Sauces)
      const panel4 = await page.locator('#food-gallery div[role="button"]').nth(3);
      await panel4.click();
      await page.waitForTimeout(800);
      await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/verify_gallery_panel4.png' });
    }
    await page.close();
  }

  // 2. Mobile 390px
  {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.goto('http://localhost:3000/#v2', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1000);

    const gallery = await page.$('#food-gallery');
    if (gallery) {
      await gallery.scrollIntoViewIfNeeded();
      await page.waitForTimeout(600);
      await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/verify_gallery_mobile.png' });
    }
    await page.close();
  }

  await browser.close();
  console.log('Gallery verification screenshots captured successfully.');
}

main().catch(console.error);
