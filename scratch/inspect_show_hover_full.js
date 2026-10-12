const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');

const target = 'function showHoverCard(';
const idx = content.indexOf(target);
console.log('showHoverCard at', idx);
if (idx !== -1) {
  console.log(content.substring(idx, idx + 2500));
}
