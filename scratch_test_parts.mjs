import { chromium } from 'playwright';

async function main() {
  const browser = await chromium.launch({ channel: 'chrome' });
  const page = await browser.newPage({ viewport: { width: 800, height: 900 } });
  
  await page.setContent(`
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body {
          background: #F7F5F1;
          margin: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          height: 100vh;
        }
        .stage {
          position: relative;
          width: 400px;
          height: 700px;
          border: 1px dashed #ccc;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .part {
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          transition: transform 0.3s ease;
        }
        /* Assembled positions */
        .jar {
          width: 150px;
          bottom: 350px;
          z-index: 3;
        }
        .blade {
          width: 156px;
          bottom: 300px;
          z-index: 2;
        }
        .base {
          width: 220px;
          bottom: 80px;
          z-index: 1;
        }
      </style>
    </head>
    <body>
      <div class="stage">
        <img src="http://localhost:3000/assets/version02/cinematic/tall-jar.webp" class="part jar" />
        <img src="http://localhost:3000/assets/version02/cinematic/blade.webp" class="part blade" />
        <img src="http://localhost:3000/assets/version02/cinematic/base.webp" class="part base" />
      </div>
    </body>
    </html>
  `);
  
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/test_parts_assembled.png' });
  
  // Now simulate exploded
  await page.evaluate(() => {
    document.querySelector('.jar').style.transform = 'translateX(-50%) translateY(-110px)';
    document.querySelector('.blade').style.transform = 'translateX(-50%) translateY(-30px)';
    document.querySelector('.base').style.transform = 'translateX(-50%) translateY(40px)';
  });
  await page.waitForTimeout(500);
  await page.screenshot({ path: 'C:/Users/asus s/.gemini/antigravity/brain/da80d9b3-96e6-4219-9e18-cdcd7d8d02e6/test_parts_exploded.png' });

  await browser.close();
  console.log('Test screenshots taken');
}

main().catch(console.error);
