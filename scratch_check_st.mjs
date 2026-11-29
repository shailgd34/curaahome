import { chromium } from 'playwright';

async function main() {
  const browser = await chromium.launch({ channel: 'chrome' });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3000/#v2', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  // Let's check the triggers registered in ScrollTrigger
  const triggers = await page.evaluate(() => {
    // @ts-ignore
    const ScrollTrigger = window.ScrollTrigger || (window.gsap && window.gsap.ScrollTrigger);
    if (!ScrollTrigger) return 'ScrollTrigger not on window';
    return ScrollTrigger.getAll().map(st => ({
      id: st.vars.id,
      start: st.start,
      end: st.end,
      pin: !!st.pin,
      pinSpacer: !!st.spacer
    }));
  });
  console.log('Registered ScrollTriggers:', triggers);

  await browser.close();
}

main().catch(console.error);
