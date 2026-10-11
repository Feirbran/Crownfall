const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const needle = 'document.getElementById(\'chessboard\')';
let idx = 0;
while ((idx = html.indexOf(needle, idx)) !== -1) {
  console.log('Found at pos', idx);
  console.log(html.slice(Math.max(0, idx - 100), Math.min(html.length, idx + 500)));
  console.log('='.repeat(40));
  idx += needle.length;
}
