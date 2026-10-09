const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const pos = html.indexOf('function buyExpansion1Pack(');
if (pos !== -1) {
  console.log(html.slice(pos, pos + 2500));
} else {
  console.log('buyExpansion1Pack not found');
}
