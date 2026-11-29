import { chromium } from 'playwright';

async function main() {
  const browser = await chromium.launch({ channel: 'chrome' });
  const page = await browser.newPage({ viewport: { width: 1774, height: 887 } });
  await page.goto('http://localhost:3000/Images/Blender%20Control%20Panel%20Close-Up.png');
  await page.waitForTimeout(500);

  // Take screenshot with coordinate grid overlay to visually verify button center positions
  await page.evaluate(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1774;
    canvas.height = 887;
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '999999';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    // Draw crosshairs at candidate button positions:
    // Image is 1774 x 887.
    // Center is (887, 443.5).
    // Let's test candidate relative positions:
    // LED 29: center x ~ 887, y ~ 310
    // ON/OFF: x ~ 725, y ~ 350
    // SMART BLEND: x ~ 1050, y ~ 350
    // PULSE BLEND: x ~ 750, y ~ 485
    // POWER BLEND: x ~ 1025, y ~ 485

    const points = [
      { name: 'LED', x: 887, y: 310 },
      { name: 'ON/OFF', x: 725, y: 350 },
      { name: 'SMART', x: 1050, y: 350 },
      { name: 'PULSE', x: 750, y: 485 },
      { name: 'POWER', x: 1025, y: 485 }
    ];

    points.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 10, 0, Math.PI * 2);
      ctx.fillStyle = '#FF003C';
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.font = '20px sans-serif';
      ctx.fillStyle = 'yellow';
      ctx.fillText(p.name, p.x + 15, p.y + 5);
    });
  });

  await page.screenshot({ path: 'scratch_button_coords.png' });
  await browser.close();
  console.log('Done measuring buttons');
}

main().catch(console.error);
