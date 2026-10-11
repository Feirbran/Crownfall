const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const target = 'class="tray-type-counters"';
const idx = html.indexOf(target);
console.log('Pos:', idx);
console.log(JSON.stringify(html.slice(idx - 20, idx + 450)));
