const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');
const idx = html.indexOf('function renderHand(');
if (idx !== -1) {
  console.log(html.slice(idx + 1800, idx + 4000));
}
