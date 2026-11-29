import { chromium } from 'playwright';

async function main() {
  const browser = await chromium.launch({ channel: 'chrome' });
  const page = await browser.newPage({ viewport: { width: 800, height: 600 } });
  
  const files = ['tall-jar.webp', 'blade.webp', 'engineering-seals.webp', 'motor.webp', 'base.webp', 'feature-bottom-vent.webp'];
  for (const f of files) {
    await page.goto('http://localhost:3000/assets/version02/cinematic/' + f);
    await page.screenshot({ path: 'scratch_layer_' + f.replace(/\.[a-z]+$/, '') + '.png' });
  }
  await browser.close();
  console.log('Layers checked');
}

main().catch(console.error);
