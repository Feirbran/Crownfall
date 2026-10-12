const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');

const target = '<div id="hover-card-preview"';
const idx = content.indexOf(target);
if (idx !== -1) {
  console.log(content.substring(idx, idx + 1200));
}
