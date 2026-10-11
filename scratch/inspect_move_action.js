const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const idx = html.indexOf('function executeMoveAction(');
console.log(html.slice(idx, idx + 2500));
