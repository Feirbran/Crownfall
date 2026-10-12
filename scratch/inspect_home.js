const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const homeStart = html.indexOf('id="pane-home"');
const nextPane = html.indexOf('id="pane-deck"', homeStart);
console.log(html.slice(homeStart + 3000, nextPane));
