const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const loreStart = html.indexOf('id="pane-lore"');
const loreEnd = html.indexOf('id="pane-tutorial"', loreStart);
const loreText = html.slice(loreStart, loreEnd);

const headers = loreText.match(/<h[23][^>]*>(.*?)<\/h[23]>/gi) || [];
headers.forEach(h => console.log(h.replace(/<[^>]+>/g, '').trim()));
