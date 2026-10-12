const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');

const target1 = 'card.set === 0 || card.set === \'α\'';
const idx1 = content.indexOf(target1);
if (idx1 !== -1) {
  console.log('=== MATCH 3 CONTEXT ===');
  console.log(content.substring(idx1 - 400, idx1 + 400));
}

const target2 = 'if (isAlpha) return 4;';
const idx2 = content.indexOf(target2);
if (idx2 !== -1) {
  console.log('=== MATCH 4 CONTEXT ===');
  console.log(content.substring(idx2 - 400, idx2 + 400));
}
