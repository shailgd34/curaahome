import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1464, height: 1200 } });

  // Let's take 4 quadrants of sliderThird.webp
  await page.goto('file:///E:/curaahome/public/assets/story/sliderThird.webp');
  await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/sliderThird-full.png' });

  // And imageTop.webp
  await page.goto('file:///E:/curaahome/public/assets/story/imageTop.webp');
  await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/imageTop-full.png' });

  // And slider1-1, 1-2, 1-3
  await page.goto('file:///E:/curaahome/public/assets/story/slider1-1.webp');
  await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/slider1-1-full.png' });

  await page.goto('file:///E:/curaahome/public/assets/story/slider2-1.webp');
  await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/slider2-1-full.png' });

  await page.goto('file:///E:/curaahome/public/assets/story/slider3-1.webp');
  await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/slider3-1-full.png' });

  await page.goto('file:///E:/curaahome/public/assets/story/slider4-1.webp');
  await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/slider4-1-full.png' });

  await page.goto('file:///E:/curaahome/public/assets/story/slider5-1.webp');
  await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/slider5-1-full.png' });

  await page.goto('file:///E:/curaahome/public/assets/story/lastSlider.webp');
  await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/lastSlider-full.png' });

  console.log('Saved all full-res screenshots!');
  await browser.close();
})();
