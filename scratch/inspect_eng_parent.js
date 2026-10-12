const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const idx = html.indexOf('<div class="eng-card"');
console.log(html.slice(idx - 300, idx + 100));
