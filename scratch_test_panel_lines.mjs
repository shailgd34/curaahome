import { chromium } from 'playwright';

async function testPanelLines() {
  const browser = await chromium.launch({ channel: 'chrome' });
  const page = await browser.newPage({ viewport: { width: 1200, height: 600 } });
  
  await page.setContent(`
    <body style="margin: 0; background: #080808; display: flex; align-items: center; justify-content: center; height: 100vh;">
      <div style="position: relative; width: 1200px; height: 600px; display: flex; align-items: center; justify-content: center;">
        <img src="http://localhost:3000/Images/Blender%20Control%20Panel%20Close-Up.png" style="max-height: 480px; width: auto;" />
        <svg viewBox="0 0 1200 600" style="position: absolute; inset: 0; width: 100%; height: 100%;">
          <!-- 1. Top center: LED display (cx=600, cy=185) -->
          <circle cx="600" cy="185" r="5" fill="#FF003C" stroke="#fff" stroke-width="1.5" />
          <path d="M 600 185 L 600 60" stroke="#FF003C" stroke-width="1" fill="none" />
          
          <!-- 2. Top left: ON/OFF button (cx=430, cy=230) -->
          <circle cx="430" cy="230" r="5" fill="#FF003C" stroke="#fff" stroke-width="1.5" />
          <path d="M 430 230 L 200 230" stroke="#FF003C" stroke-width="1" fill="none" />
          
          <!-- 3. Bottom left: PULSE BLEND button (cx=450, cy=330) -->
          <circle cx="450" cy="330" r="5" fill="#FF003C" stroke="#fff" stroke-width="1.5" />
          <path d="M 450 330 L 200 330" stroke="#FF003C" stroke-width="1" fill="none" />
          
          <!-- 4. Top right: SMART BLEND button (cx=770, cy=230) -->
          <circle cx="770" cy="230" r="5" fill="#FF003C" stroke="#fff" stroke-width="1.5" />
          <path d="M 770 230 L 1000 230" stroke="#FF003C" stroke-width="1" fill="none" />
          
          <!-- 5. Bottom right: POWER BLEND button (cx=750, cy=330) -->
          <circle cx="750" cy="330" r="5" fill="#FF003C" stroke="#fff" stroke-width="1.5" />
          <path d="M 750 330 L 1000 330" stroke="#FF003C" stroke-width="1" fill="none" />
        </svg>
      </div>
    </body>
  `);
  await page.waitForTimeout(500);
  await page.screenshot({ path: 'test_panel_lines_aligned.png' });
  console.log('Saved test_panel_lines_aligned.png');
  await browser.close();
}
testPanelLines();
