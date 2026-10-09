const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

html = html.replace('const fTypeAll = document.getElementById(\'filter-type-all\');', '');
html = html.replace('const fTypeAltar = document.getElementById(\'filter-type-altar\');', '');
html = html.replace('const fTypeUnit = document.getElementById(\'filter-type-unit\');', '');
html = html.replace('const fTypeSpell = document.getElementById(\'filter-type-spell\');', '');
html = html.replace('const fSetAll = document.getElementById(\'filter-set-all\');', '');

fs.writeFileSync('index.html', html, 'utf8');
fs.writeFileSync('crownfall.html', html, 'utf8');
console.log('Removed duplicate const declarations for filter pills');
