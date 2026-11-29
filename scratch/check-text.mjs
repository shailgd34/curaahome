import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage();

  // Let's inspect what is in sliderThird.webp
  await page.goto('file:///E:/curaahome/public/assets/story/sliderThird.webp');
  const thirdDesc = await page.evaluate(() => {
    // Check dimensions and some properties
    const img = document.querySelector('img');
    return { w: img.naturalWidth, h: img.naturalHeight };
  });

  await page.goto('file:///E:/curaahome/public/assets/story/imageTop.webp');
  const topDesc = await page.evaluate(() => {
    const img = document.querySelector('img');
    return { w: img.naturalWidth, h: img.naturalHeight };
  });

  console.log('sliderThird:', thirdDesc);
  console.log('imageTop:', topDesc);
  await browser.close();
})();
