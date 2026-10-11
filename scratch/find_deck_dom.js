const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const target = 'tray-cards-stack';
let pos = 0;
while ((pos = html.indexOf(target, pos)) !== -1) {
  console.log('Found at pos', pos);
  console.log(html.slice(Math.max(0, pos - 300), Math.min(html.length, pos + 300)));
  console.log('---'.repeat(20));
  pos += target.length;
}
