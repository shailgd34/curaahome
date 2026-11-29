import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1464, height: 1200 } });

  // Let's inspect sliderThird vs imageTop
  await page.goto('file:///E:/curaahome/public/assets/story/imageTop.webp');
  await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/check-imageTop.png' });

  await page.goto('file:///E:/curaahome/public/assets/story/sliderThird.webp');
  await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/check-sliderThird.png' });

  await page.goto('file:///E:/curaahome/public/assets/story/slider1-1.webp');
  await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/check-slider1-1.png' });

  await page.goto('file:///E:/curaahome/public/assets/story/slider2-1.webp');
  await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/check-slider2-1.png' });

  await page.goto('file:///E:/curaahome/public/assets/story/slider3-1.webp');
  await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/check-slider3-1.png' });

  await page.goto('file:///E:/curaahome/public/assets/story/slider4-1.webp');
  await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/check-slider4-1.png' });

  await page.goto('file:///E:/curaahome/public/assets/story/slider5-1.webp');
  await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/check-slider5-1.png' });

  await page.goto('file:///E:/curaahome/public/assets/story/lastSlider.webp');
  await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/check-lastSlider.png' });

  console.log('Checked key images!');
  await browser.close();
})();
