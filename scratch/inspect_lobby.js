const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const pos = html.indexOf('id="pane-battle-lobby"');
const end = html.indexOf('id="pane-battle"', pos);
console.log(html.slice(pos, end));
