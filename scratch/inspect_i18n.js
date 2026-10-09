const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const pos = html.indexOf('const I18N =');
const end = html.indexOf('function detectInitialLanguage()', pos);
console.log(html.slice(pos, end));
