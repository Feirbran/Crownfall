const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');
const idx = html.indexOf('function renderHand(');
if (idx !== -1) {
  console.log(html.slice(idx + 5300, idx + 7500));
}
