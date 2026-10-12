const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');
const dIdx = html.indexOf('function drawCard(');
console.log(html.slice(dIdx, dIdx + 800));
