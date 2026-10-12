const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');

const target = 'typeLabels = isEn ?';
const idx = content.indexOf(target);
if (idx !== -1) {
  console.log(content.substring(idx - 100, idx + 2000));
}
