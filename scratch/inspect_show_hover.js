const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');

const target = 'document.getElementById(\'hover-card-preview\');';
const idx = content.indexOf(target, 700000);
if (idx !== -1) {
  console.log(content.substring(idx - 100, idx + 1800));
}
