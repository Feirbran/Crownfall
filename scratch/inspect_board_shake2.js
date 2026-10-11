const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const idx = html.indexOf('@keyframes boardShakeHeavy');
console.log(JSON.stringify(html.slice(idx, idx + 400)));
