const fs = require('fs');
const path = require('path');

let html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');

html = html.replace(
  'const menuBackAuthBtn = document.querySelector(\'#pane-auth button[onclick*="showPaneDirect(\\\'home\\\')"]\');',
  'const menuBackAuthBtn = document.querySelector(\'#pane-auth button[onclick*="showPaneDirect"]\');'
);

fs.writeFileSync(path.join(__dirname, '../index.html'), html, 'utf8');
fs.writeFileSync(path.join(__dirname, '../crownfall.html'), html, 'utf8');

console.log('Fixed line 944 nested quotes in index.html and crownfall.html');
