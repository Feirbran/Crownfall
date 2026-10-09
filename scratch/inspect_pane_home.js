const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');
const start = html.indexOf('<div id="pane-home"');
const end = html.indexOf('<!-- DECKBUILDER PROFESSIONALE', start);
console.log(html.slice(start, end));
