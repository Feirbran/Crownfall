const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const sIdx = html.indexOf('id="pane-battle-lobby"');
console.log(html.slice(sIdx + 3000, sIdx + 7000));
