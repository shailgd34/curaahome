import { chromium } from 'playwright';

async function main() {
  const browser = await chromium.launch({ channel: 'chrome' });
  const page = await browser.newPage({ viewport: { width: 1400, height: 600 } });
  await page.setContent(`
    <!DOCTYPE html>
    <html>
      <body style="background: #141414; margin: 20px; display: flex; gap: 15px;">
        <div style="flex: 1;"><img src="http://localhost:3000/assets/version02/Strawberry Smoothie Pour-4.png" style="width: 100%; height: 500px; object-fit: cover;" /><p style="color:white; text-align:center;">Smoothies</p></div>
        <div style="flex: 1;"><img src="http://localhost:3000/assets/version02/Vibrant Turmeric and Spice Still Life-6.png" style="width: 100%; height: 500px; object-fit: cover;" /><p style="color:white; text-align:center;">Spices</p></div>
        <div style="flex: 1;"><img src="http://localhost:3000/assets/version02/cinematic/lifestyle-nuts.webp" style="width: 100%; height: 500px; object-fit: cover;" /><p style="color:white; text-align:center;">Nut Butters</p></div>
        <div style="flex: 1;"><img src="http://localhost:3000/assets/version02/Vibrant Coriander Chutney Still Life-5.png" style="width: 100%; height: 500px; object-fit: cover;" /><p style="color:white; text-align:center;">Chutneys</p></div>
        <div style="flex: 1;"><img src="http://localhost:3000/assets/version02/cinematic/lifestyle-everyday.webp" style="width: 100%; height: 500px; object-fit: cover;" /><p style="color:white; text-align:center;">Everyday</p></div>
      </body>
    </html>
  `);
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/test_5_panels.png' });
  await browser.close();
}

main().catch(console.error);
