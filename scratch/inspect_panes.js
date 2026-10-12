const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const paneRegex = /id="pane-([^"]+)"/g;
let match;
const panes = [];
while ((match = paneRegex.exec(html)) !== null) {
  panes.push(match[1]);
}
console.log('Panes:', panes);
