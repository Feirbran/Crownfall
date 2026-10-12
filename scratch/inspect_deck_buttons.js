const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const dbIdx = html.indexOf('id="pane-deck"');
const endDbIdx = html.indexOf('id="pane-battle-lobby"', dbIdx);
console.log(html.slice(dbIdx + 1500, endDbIdx).slice(-1500));
