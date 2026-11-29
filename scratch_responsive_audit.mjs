import { chromium } from 'playwright';

async function main() {
  const browser = await chromium.launch({ channel: 'chrome' });

  // Test 3 viewports: 390px (Mobile), 768px (Tablet), 1440px (Desktop)
  const viewports = [
    { name: 'mobile_390', width: 390, height: 844 },
    { name: 'tablet_768', width: 768, height: 1024 },
    { name: 'desktop_1440', width: 1440, height: 900 },
  ];

  for (const vp of viewports) {
    const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
    await page.goto('http://localhost:3000/#v2', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1000);

    // Check for horizontal overflow
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
    const hasOverflow = scrollWidth > clientWidth;

    console.log(`${vp.name}: scrollWidth=${scrollWidth}, clientWidth=${clientWidth}, overflow=${hasOverflow}`);

    // Capture Full page screenshot for inspection
    await page.screenshot({
      path: `C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/audit_${vp.name}.png`,
      fullPage: false,
    });

    await page.close();
  }

  await browser.close();
  console.log('Responsive audit completed.');
}

main().catch(console.error);
