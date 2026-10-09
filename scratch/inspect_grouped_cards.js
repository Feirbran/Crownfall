const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');

const start = html.indexOf('function renderGroupedCards(');
console.log(html.slice(start - 800, start + 2500));
