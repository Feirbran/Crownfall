const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const regex = /[^\n]*unlockedCommanders[^\n]*/g;
let m;
let count = 0;
while ((m = regex.exec(html)) !== null) {
  count++;
  console.log(`${count}: [line around ${html.substring(0, m.index).split('\n').length}] ${m[0].trim()}`);
}
