const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const beoIdx = html.indexOf('id="battle-end-overlay"');
console.log(html.slice(beoIdx, beoIdx + 1200));
