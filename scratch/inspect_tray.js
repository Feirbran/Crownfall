const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const pos = html.indexOf('function renderTray(');
const end = html.indexOf('function autoCompleteDeck(', pos);
console.log(html.slice(pos, end));
