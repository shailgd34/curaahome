import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage();
  
  try {
    console.log('Navigating to https://www.youtube.com/@Curaahome/shorts ...');
    await page.goto('https://www.youtube.com/@Curaahome/shorts', { waitUntil: 'domcontentloaded', timeout: 20000 });
    await page.waitForTimeout(4000);
    
    const shorts = await page.evaluate(() => {
      const links = Array.from(document.querySelectorAll('a[href*="/shorts/"]'));
      const seen = new Set();
      const results = [];
      for (const a of links) {
        const href = a.getAttribute('href') || '';
        const match = href.match(/\/shorts\/([a-zA-Z0-9_-]+)/);
        if (match && match[1]) {
          const id = match[1];
          if (!seen.has(id)) {
            seen.add(id);
            const titleEl = a.querySelector('#video-title') || a.querySelector('span');
            const title = a.getAttribute('title') || a.getAttribute('aria-label') || (titleEl ? titleEl.textContent.trim() : '');
            results.push({ id, title, url: `https://www.youtube.com/shorts/${id}` });
          }
        }
      }
      return results;
    });
    
    console.log(`FOUND ${shorts.length} SHORTS:`);
    console.log(JSON.stringify(shorts, null, 2));
  } catch (err) {
    console.log('Error fetching shorts:', err.message);
  } finally {
    await browser.close();
  }
})();
