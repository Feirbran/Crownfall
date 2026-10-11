const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const idx = html.indexOf('boardShakeHeavy');
console.log(JSON.stringify(html.slice(idx - 50, idx + 300)));
