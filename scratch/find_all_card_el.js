const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');

const target = 'const cardEl = document.createElement(\'div\');';
let idx = 0;
while ((idx = content.indexOf(target, idx)) !== -1) {
  console.log(`\n=== cardEl at ${idx} ===`);
  console.log(content.substring(idx, idx + 1000).replace(/\n/g, ' '));
  idx += target.length;
}
