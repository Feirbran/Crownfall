const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const matches = html.match(/id="pane-[^"]+"/g);
console.log('Panes:', matches);

const marketMatches = html.match(/.{0,50}buyExpansion1Pack.{0,50}/g);
console.log('buyExpansion1Pack matches:', marketMatches);
