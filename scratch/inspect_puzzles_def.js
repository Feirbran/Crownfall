const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');

const idx = content.indexOf('const TACTICAL_PUZZLES =');
console.log('TACTICAL_PUZZLES at', idx);
if (idx !== -1) {
  console.log(content.substring(idx, idx + 2500));
}
