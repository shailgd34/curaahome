import { chromium } from 'playwright';

async function main() {
  const browser = await chromium.launch({ channel: 'chrome' });
  const page = await browser.newPage({ viewport: { width: 1000, height: 800 } });
  await page.setContent(`
    <!DOCTYPE html>
    <html>
      <body style="background: #F7F5F1; margin: 0; display: flex; justify-content: center; align-items: center; height: 100vh;">
        <video id="v" src="http://localhost:3000/Images/exlpodevideo.mp4" autoplay muted loop playsinline style="max-width: 600px; max-height: 600px;"></video>
      </body>
    </html>
  `);
  
  await page.waitForTimeout(2000);
  const meta = await page.evaluate(() => {
    const v = document.getElementById('v');
    return { w: v.videoWidth, h: v.videoHeight, duration: v.duration };
  });
  console.log('Video meta:', meta);

  await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/video_frame.png' });
  await browser.close();
}

main().catch(console.error);
