const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const pos = html.indexOf('function updatePhaseUI(');
const end = html.indexOf('function onSquareClick(', pos);
console.log(html.slice(pos, end));
