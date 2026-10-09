const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');

const start = html.indexOf('<aside class="arena-deck-tray">');
const end = html.indexOf('</aside>', start);

console.log(html.slice(start, end + 10));
