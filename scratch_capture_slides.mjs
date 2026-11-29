import { chromium } from 'playwright';

async function main() {
  const browser = await chromium.launch({ channel: 'chrome' });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3000/#v2', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  await page.evaluate(() => {
    document.getElementById('performance-story')?.scrollIntoView();
  });
  await page.waitForTimeout(600);
  await page.screenshot({ path: 'scratch_slide1.png' });

  // jump to slide 2
  await page.evaluate(() => {
    const btns = document.querySelectorAll('#performance-story footer button');
    if (btns[1]) btns[1].click();
  });
  await page.waitForTimeout(600);
  await page.screenshot({ path: 'scratch_slide2.png' });

  // jump to slide 3
  await page.evaluate(() => {
    const btns = document.querySelectorAll('#performance-story footer button');
    if (btns[2]) btns[2].click();
  });
  await page.waitForTimeout(600);
  await page.screenshot({ path: 'scratch_slide3.png' });

  await browser.close();
  console.log('Finished capturing all 3 slides!');
}

main().catch(console.error);
