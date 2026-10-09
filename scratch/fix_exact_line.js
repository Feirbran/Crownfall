const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');
const lines = html.split('\n');
lines[9096] = '      const menuBackAuthBtn = document.querySelector("#pane-auth button[onclick*=\\"showPaneDirect\\"]");';

html = lines.join('\n');
fs.writeFileSync('index.html', html, 'utf8');
fs.writeFileSync('crownfall.html', html, 'utf8');
console.log('Updated line 9097 in index.html and crownfall.html');
