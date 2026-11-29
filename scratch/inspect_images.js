const fs = require('fs');

const assetsContent = fs.readFileSync('src/data/assets.ts', 'utf8');
const regex = /"filename":\s*"([^"]+)",\s*"path":\s*"([^"]+)"[\s\S]*?"title":\s*"([^"]+)"/g;
let m;
while ((m = regex.exec(assetsContent)) !== null) {
  console.log(`${m[1]} -> ${m[2]} (${m[3]})`);
}
