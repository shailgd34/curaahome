import { chromium } from 'playwright';

async function check() {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3000/');
  const footerBox = await page.locator('footer').boundingBox();
  const marqueeBox = await page.locator('footer > div').first().boundingBox();
  const textBox = await page.locator('footer span').first().boundingBox();
  console.log('Footer:', footerBox);
  console.log('Marquee:', marqueeBox);
  console.log('Text:', textBox);
  await browser.close();
}
check();
