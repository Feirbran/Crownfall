const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');
const idx = html.indexOf('function formatCommanderDesc(');
if (idx !== -1) {
  console.log(html.slice(idx, idx + 1200));
}
