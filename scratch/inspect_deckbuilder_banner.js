const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

const p = html.indexOf('function renderDeckBuilder()');
console.log(html.slice(p, p + 2500));
