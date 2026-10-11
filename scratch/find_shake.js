const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const needle = 'triggerScreenShake';
let idx = 0;
while ((idx = html.indexOf(needle, idx)) !== -1) {
  console.log('Found at pos', idx);
  console.log(html.slice(Math.max(0, idx - 50), Math.min(html.length, idx + 100)));
  idx += needle.length;
}
