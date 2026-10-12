const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');

const idx = content.indexOf('function renderCardArtHtml(');
console.log('renderCardArtHtml at', idx);
if (idx !== -1) {
  console.log(content.substring(idx, idx + 1800));
}
