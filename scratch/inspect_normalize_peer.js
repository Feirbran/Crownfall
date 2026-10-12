const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const sIdx = html.indexOf('function normalizePeerCode');
console.log(html.slice(sIdx, sIdx + 400));
