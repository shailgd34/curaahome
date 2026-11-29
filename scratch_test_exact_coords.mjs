import { chromium } from 'playwright';

async function testExactCoords() {
  const browser = await chromium.launch({ channel: 'chrome' });
  const page = await browser.newPage({ viewport: { width: 1200, height: 600 } });
  
  await page.setContent(`
    <body style="margin: 0; background: #080808; display: flex; align-items: center; justify-content: center; height: 100vh;">
      <div style="position: relative; width: 1200px; height: 600px; display: flex; align-items: center; justify-content: center;">
        <img src="http://localhost:3000/Images/Blender%20Control%20Panel%20Close-Up.png" style="max-height: 480px; width: auto;" />
        <svg viewBox="0 0 1200 600" style="position: absolute; inset: 0; width: 100%; height: 100%;">
          <!-- 1. Top center: LED display -->
          <circle cx="600" cy="190" r="5" fill="#FF003C" stroke="#fff" stroke-width="1.5" />
          <path d="M 600 190 L 600 70" stroke="#FF003C" stroke-width="1.5" fill="none" />
          
          <!-- 2. Top left: ON/OFF button -->
          <circle cx="455" cy="230" r="5" fill="#FF003C" stroke="#fff" stroke-width="1.5" />
          <path d="M 455 230 L 220 230" stroke="#FF003C" stroke-width="1.5" fill="none" />
          
          <!-- 3. Bottom left: PULSE BLEND button -->
          <circle cx="475" cy="330" r="5" fill="#FF003C" stroke="#fff" stroke-width="1.5" />
          <path d="M 475 330 L 220 330" stroke="#FF003C" stroke-width="1.5" fill="none" />
          
          <!-- 4. Top right: SMART BLEND button -->
          <circle cx="745" cy="230" r="5" fill="#FF003C" stroke="#fff" stroke-width="1.5" />
          <path d="M 745 230 L 980 230" stroke="#FF003C" stroke-width="1.5" fill="none" />
          
          <!-- 5. Bottom right: POWER BLEND button -->
          <circle cx="725" cy="330" r="5" fill="#FF003C" stroke="#fff" stroke-width="1.5" />
          <path d="M 725 330 L 980 330" stroke="#FF003C" stroke-width="1.5" fill="none" />
        </svg>
      </div>
    </body>
  `);
  await page.waitForTimeout(500);
  await page.screenshot({ path: 'test_exact_button_coords.png' });
  console.log('Saved test_exact_button_coords.png');
  await browser.close();
}
testExactCoords();
