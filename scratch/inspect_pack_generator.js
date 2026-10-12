const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');

const target = 'const packCards = [';
const idx = content.indexOf(target);
if (idx !== -1) {
  console.log(content.substring(idx - 1500, idx + 800));
}
