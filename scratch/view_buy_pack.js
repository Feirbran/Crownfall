const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const sIdx = html.indexOf('function buyExpansion1Pack()');
const eIdx = html.indexOf('function ', sIdx + 100);
console.log('buyExpansion1Pack function:\n', html.substring(sIdx, sIdx + 3000));
