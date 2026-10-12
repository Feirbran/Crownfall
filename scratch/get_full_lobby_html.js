const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const sIdx = html.indexOf('id="pane-battle-lobby"');
const eIdx = html.indexOf('id="pane-battle"');
console.log('Lobby snippet start to end:', sIdx, eIdx);
console.log(html.slice(sIdx, eIdx));
