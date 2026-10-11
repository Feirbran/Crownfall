const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const needle = 'id="chessboard"';
const idx = html.indexOf(needle);
console.log('Pos:', idx);
console.log(html.slice(Math.max(0, idx - 200), Math.min(html.length, idx + 500)));
