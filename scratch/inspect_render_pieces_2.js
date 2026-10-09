const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');

const start = html.indexOf('function renderPieces(');
console.log(html.slice(start + 2500, start + 4500));
