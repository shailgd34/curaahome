import { chromium } from 'playwright';

async function findButtonCoords() {
  const browser = await chromium.launch({ channel: 'chrome' });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3000/#v2', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  // Jump to digital interface tab
  const tabBtn = await page.$('#cinematic-film header button');
  if (tabBtn) await tabBtn.click();
  await page.waitForTimeout(600);

  // Get SVG bounding box and image bounding box
  const coords = await page.evaluate(() => {
    const svg = document.querySelector('#cinematic-film svg');
    const img = document.querySelector('#cinematic-film img[src*="Control Panel"]');
    const svgRect = svg ? svg.getBoundingClientRect() : null;
    const imgRect = img ? img.getBoundingClientRect() : null;

    return {
      svg: svgRect,
      img: imgRect,
    };
  });
  console.log('DOM Boxes:', coords);

  // Let's create an interactive test page where we can draw grid/markers on the image
  // to find the EXACT cx, cy in 1200x600 viewBox
  const testPage = await browser.newPage({ viewport: { width: 1200, height: 600 } });
  await testPage.setContent(`
    <body style="margin: 0; background: #080808; display: flex; align-items: center; justify-content: center; height: 100vh;">
      <div style="position: relative; width: 1200px; height: 600px; display: flex; align-items: center; justify-content: center;">
        <img id="img" src="http://localhost:3000/Images/Blender%20Control%20Panel%20Close-Up.png" style="max-height: 480px; width: auto;" />
        <svg id="svg" viewBox="0 0 1200 600" style="position: absolute; inset: 0; width: 100%; height: 100%;">
          <!-- Grid of test dots across the buttons -->
          <!-- ON/OFF button is top left -->
          <circle id="onoff_1" cx="430" cy="200" r="4" fill="yellow" />
          <circle id="onoff_2" cx="440" cy="230" r="4" fill="cyan" />
          <circle id="onoff_3" cx="450" cy="250" r="4" fill="lime" />
          <circle id="onoff_4" cx="430" cy="260" r="4" fill="magenta" />
          <circle id="onoff_5" cx="420" cy="240" r="4" fill="white" />
        </svg>
      </div>
    </body>
  `);
  await testPage.waitForTimeout(500);
  await testPage.screenshot({ path: 'test_grid_coords.png' });
  console.log('Saved test_grid_coords.png');

  await browser.close();
}
findButtonCoords();
