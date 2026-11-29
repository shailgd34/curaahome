import fs from 'fs';

// Use Playwright's browser canvas for zero-dependency image processing
async function processImage() {
  const { chromium } = await import('playwright');
  const browser = await chromium.launch({ channel: 'chrome' });
  const page = await browser.newPage();
  
  // Load original image into browser and do connected flood fill on white background
  const imgBase64 = fs.readFileSync('Images/sanjayimage.png').toString('base64');
  
  const resultBase64 = await page.evaluate(async (base64) => {
    const img = new Image();
    img.src = 'data:image/png;base64,' + base64;
    await img.decode();
    
    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0);
    
    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imgData.data;
    const w = canvas.width;
    const h = canvas.height;
    
    // Breadth-first search / queue flood-fill from border pixels that are near-white
    const visited = new Uint8Array(w * h);
    const queue = [];
    
    function isWhite(idx) {
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const a = data[idx + 3];
      if (a === 0) return true;
      // Background is clean studio white: all channels high and low saturation
      return (r > 240 && g > 240 && b > 240);
    }
    
    // Add border pixels to queue
    for (let x = 0; x < w; x++) {
      // top row
      let idx = (0 * w + x) * 4;
      if (isWhite(idx)) { queue.push(x, 0); visited[0 * w + x] = 1; }
      // bottom row
      idx = ((h - 1) * w + x) * 4;
      if (isWhite(idx)) { queue.push(x, h - 1); visited[(h - 1) * w + x] = 1; }
    }
    for (let y = 0; y < h; y++) {
      // left col
      let idx = (y * w + 0) * 4;
      if (isWhite(idx) && !visited[y * w + 0]) { queue.push(0, y); visited[y * w + 0] = 1; }
      // right col
      idx = (y * w + (w - 1)) * 4;
      if (isWhite(idx) && !visited[y * w + (w - 1)]) { queue.push(w - 1, y); visited[y * w + (w - 1)] = 1; }
    }
    
    let head = 0;
    while (head < queue.length) {
      const cx = queue[head++];
      const cy = queue[head++];
      const pIdx = (cy * w + cx) * 4;
      
      // Make transparent
      data[pIdx + 3] = 0;
      
      // 4-way neighbors
      const neighbors = [
        [cx + 1, cy],
        [cx - 1, cy],
        [cx, cy + 1],
        [cx, cy - 1]
      ];
      
      for (const [nx, ny] of neighbors) {
        if (nx >= 0 && nx < w && ny >= 0 && ny < h) {
          const nCoord = ny * w + nx;
          if (!visited[nCoord]) {
            visited[nCoord] = 1;
            const nIdx = nCoord * 4;
            if (isWhite(nIdx)) {
              queue.push(nx, ny);
            }
          }
        }
      }
    }
    
    ctx.putImageData(imgData, 0, 0);
    return canvas.toDataURL('image/png').split(',')[1];
  }, imgBase64);
  
  await browser.close();
  
  const buffer = Buffer.from(resultBase64, 'base64');
  fs.writeFileSync('public/Images/sanjayimage.png', buffer);
  console.log('Clean cutout saved to public/Images/sanjayimage.png, size:', buffer.length);
}

processImage().catch(console.error);
