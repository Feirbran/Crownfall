const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');

// Find all panes
const paneRegex = /<div\s+id=["'](pane-[^"']+)["'][^>]*>/gi;
let match;
const panes = [];
while ((match = paneRegex.exec(html)) !== null) {
  panes.push(match[1]);
}
console.log('Panes found:', panes);
