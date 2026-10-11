const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const target = '.tray-type-counters {';
const idx = html.indexOf(target);
console.log(html.slice(idx - 100, idx + 800));
