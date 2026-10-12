const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const cwIdx = html.indexOf('function checkWin(');
console.log(html.slice(cwIdx, cwIdx + 1200));
