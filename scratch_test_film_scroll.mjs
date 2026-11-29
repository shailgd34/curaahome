import { chromium } from 'playwright';

async function testScrollFilm() {
  const browser = await chromium.launch({ channel: 'chrome' });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3000/#v2', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  // Find cinematic-film section
  const filmY = await page.evaluate(() => {
    const el = document.getElementById('cinematic-film');
    const spacer = el.closest('.pin-spacer') || el;
    return spacer.getBoundingClientRect().top + window.scrollY;
  });
  console.log('Film pin top:', filmY);

  // Scroll to film start
  await page.evaluate((y) => window.scrollTo(0, y), filmY);
  await page.waitForTimeout(400);

  // Now simulate 15 mouse wheel scroll events of 200px each
  for (let i = 0; i <= 15; i++) {
    await page.evaluate((y) => window.scrollTo(0, y), filmY + i * 200);
    await page.waitForTimeout(200);
    const state = await page.evaluate(() => {
      const s1 = document.querySelector('#cinematic-film img[src*="Control Panel"]')?.closest('.will-change-transform');
      const s2 = document.querySelector('#cinematic-film img[src*="Component Set"]')?.closest('.will-change-transform');
      const activeTabBtn = document.querySelector('#cinematic-film header button.bg-\\[\\#FF003C\\]')?.textContent;
      return {
        scrollY: window.scrollY,
        activeTab: activeTabBtn,
        s1Opacity: s1 ? window.getComputedStyle(s1).opacity : null,
        s2Opacity: s2 ? window.getComputedStyle(s2).opacity : null,
      };
    });
    console.log(`Step ${i} (+${i * 200}px):`, state);
    if (i === 4 || i === 8 || i === 12) {
      await page.screenshot({ path: `film_scroll_step_${i}.png` });
    }
  }

  await browser.close();
}
testScrollFilm();
