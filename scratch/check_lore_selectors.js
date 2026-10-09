const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const pLore = html.indexOf('id="pane-lore"');
console.log('pane-lore starts with:');
console.log(html.slice(pLore, pLore + 300));

const pTut = html.indexOf('id="pane-tutorial"');
console.log('pane-tutorial starts with:');
console.log(html.slice(pTut, pTut + 300));
