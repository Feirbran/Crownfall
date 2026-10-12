const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');

const idx = content.indexOf('function onSquareClick(');
console.log('onSquareClick at', idx);
if (idx !== -1) {
  console.log(content.substring(idx, idx + 1500));
}
