const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');
const start = html.indexOf('function executeRiteAction(');
const absIdx = html.indexOf('addLog("Sigillo', start);
console.log(html.slice(absIdx, absIdx + 1500));
