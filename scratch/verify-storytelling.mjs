import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  
  // 1. Desktop 1440px
  const desktopPage = await browser.newPage({ viewport: { width: 1440, height: 1200 } });
  await desktopPage.goto('http://localhost:3000/');
  
  const storytellingSection = await desktopPage.locator('#storytelling');
  const height = await storytellingSection.evaluate((el) => el.getBoundingClientRect().height);
  console.log('MEASURED STORYTELLING SECTION HEIGHT (Desktop 1440px):', Math.round(height), 'px');
  
  await storytellingSection.screenshot({
    path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/phase04-editorial-grid-desktop.png'
  });

  // 2. Tablet 768px
  const tabletPage = await browser.newPage({ viewport: { width: 768, height: 1024 } });
  await tabletPage.goto('http://localhost:3000/');
  const storytellingTablet = await tabletPage.locator('#storytelling');
  await storytellingTablet.screenshot({
    path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/phase04-editorial-grid-tablet.png'
  });

  // 3. Mobile 390px
  const mobilePage = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await mobilePage.goto('http://localhost:3000/');
  const storytellingMobile = await mobilePage.locator('#storytelling');
  await storytellingMobile.screenshot({
    path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/phase04-editorial-grid-mobile.png'
  });

  // 4. Test Lightbox Open Interaction
  const firstImage = desktopPage.locator('img[alt*="Blending. Reinvented."]').first();
  await firstImage.click();
  await desktopPage.waitForTimeout(300);
  await desktopPage.screenshot({
    path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/phase04-lightbox-open-verified.png'
  });

  console.log('All verification screenshots captured successfully!');
  await browser.close();
})();
