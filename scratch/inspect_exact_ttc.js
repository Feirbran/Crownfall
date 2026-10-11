const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const idx = html.indexOf('tray-type-counters');
console.log(JSON.stringify(html.slice(idx - 20, idx + 400)));
