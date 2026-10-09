const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');

const start = html.indexOf('<div id="pane-deck"');
const end = html.indexOf('<!-- LOBBY DI BATTAGLIA', start);

console.log(html.slice(start, start + 3000));
