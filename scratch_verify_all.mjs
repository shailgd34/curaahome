import { chromium } from 'playwright';

async function verifyAll() {
  const browser = await chromium.launch({ channel: 'chrome' });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3000/#v2', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  // 1. PERFORMANCE STORY (Slide 1, 2, 3 with bottom-right images)
  await page.evaluate(() => {
    document.getElementById('performance-story')?.scrollIntoView();
  });
  await page.waitForTimeout(600);
  await page.screenshot({
    path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/verify_perf_slide1_bottomright.png',
  });
  console.log('Slide 1 captured.');

  const nextBtn = await page.$('#performance-story button[aria-label="Next slide"]');
  if (nextBtn) {
    await nextBtn.click();
    await page.waitForTimeout(800);
    await page.screenshot({
      path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/verify_perf_slide2_bottomright.png',
    });
    console.log('Slide 2 captured.');

    await nextBtn.click();
    await page.waitForTimeout(800);
    await page.screenshot({
      path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/verify_perf_slide3_bottomright.png',
    });
    console.log('Slide 3 captured.');
  }

  // 2. CINEMATIC PRODUCT FILM (Scene 1 with aligned dots & Scene 2 with component set)
  await page.evaluate(() => {
    document.getElementById('cinematic-film')?.scrollIntoView();
  });
  await page.waitForTimeout(600);
  
  // Click Digital Interface tab
  const filmTabs = await page.$$('#cinematic-film header button');
  if (filmTabs.length >= 2) {
    await filmTabs[0].click();
    await page.waitForTimeout(800);
    await page.screenshot({
      path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/verify_film_scene1_aligned.png',
    });
    console.log('Film Scene 1 captured.');

    await filmTabs[1].click();
    await page.waitForTimeout(800);
    await page.screenshot({
      path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/verify_film_scene2_aligned.png',
    });
    console.log('Film Scene 2 captured.');
  }

  await browser.close();
}

verifyAll().catch(console.error);
