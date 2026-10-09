const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');
const idx = html.indexOf('function showHoverCard(');
if (idx !== -1) {
  console.log(html.slice(idx + 1300, idx + 3500));
}
