const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const sIdx = html.indexOf('id="pane-packs"');
const eIdx = html.indexOf('id="pane-battle"', sIdx !== -1 ? sIdx : 0);
console.log('pane-packs snippet:\n', html.substring(sIdx, sIdx + 1600));
