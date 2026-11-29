import { chromium } from 'playwright';

async function main() {
  const browser = await chromium.launch({ channel: 'chrome' });
  const page = await browser.newPage({ viewport: { width: 1200, height: 800 } });
  
  const files = ['cheimage.png', 'chef-collab-cutout.png', 'chef-collab-full.png', 'chef-collab-official.webp', 'chef-sanjyot-clean.png'];
  for (const f of files) {
    await page.goto(`http://localhost:3000/assets/chef/${f}`);
    await page.screenshot({ path: `scratch_chef_${f.replace(/\.[a-z]+$/, '')}.png` });
  }
  await browser.close();
  console.log('Chef images captured');
}

main().catch(console.error);
