const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const sIdx = html.indexOf("for (let i = 0; i < 4; i++) {");
console.log(html.slice(sIdx - 150, sIdx + 400));
