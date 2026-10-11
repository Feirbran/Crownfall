const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const idx = html.indexOf("window.addEventListener('keydown'");
console.log(JSON.stringify(html.slice(idx - 150, idx + 100)));
