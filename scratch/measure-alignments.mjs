import { chromium } from 'playwright';

async function testViewport(width) {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });

  const measurements = await page.evaluate(() => {
    const results = [];
    const check = (selector, name) => {
      const el = document.querySelector(selector);
      if (el) {
        const rect = el.getBoundingClientRect();
        results.push({ name, left: Math.round(rect.left), width: Math.round(rect.width), right: Math.round(rect.right) });
      }
    };

    check('header > div', '01 Header Container');
    check('header a[aria-label*="homepage"]', '02 Header Cüraa Logo');
    check('#purchase > div', '03 Hero Container');
    check('#purchase .lg\\:col-span-7', '04 Hero Left Gallery Column');
    check('nav[aria-label="Product Sections Navigation"] > div', '05 Nav Bar Container');
    check('nav[aria-label="Product Sections Navigation"] button:first-child', '06 First Nav Button ("Overview")');
    check('#storytelling > div', '07 Storytelling Container');
    check('#storytelling .grid', '08 Storytelling Grid & Banners');
    check('#videos > div', '09 Videos Container');
    check('#videos h2', '10 Videos Heading ("See it in action")');
    check('#videos .snap-start:first-child', '11 First Video Card');
    check('#specifications > div', '12 Specs Container');
    check('#specifications h2', '13 Specs Heading ("Technical specifications")');
    check('#reviews > div', '14 Reviews Container');
    check('#reviews h2', '15 Reviews Heading ("5,000+ Reviews...")');
    check('#faqs > div', '16 FAQs Container');
    check('#faqs h2', '17 FAQs Heading');
    check('footer > div:nth-child(2)', '18 Footer Main Container');
    check('footer .lg\\:col-span-4 img', '19 Footer Cüraa Logo');

    return results;
  });

  console.log(`\n========================================`);
  console.log(`       VIEWPORT: ${width}px`);
  console.log(`========================================`);
  console.table(measurements);
  await browser.close();
}

async function run() {
  await testViewport(1440);
  await testViewport(768);
  await testViewport(390);
}

run().catch(console.error);
