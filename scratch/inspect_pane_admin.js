const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const target = 'id="pane-admin"';
const idx = html.indexOf(target);
console.log('Pos:', idx);
console.log(html.slice(idx, idx + 1500));
