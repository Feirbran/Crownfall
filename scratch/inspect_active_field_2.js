const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');

const start = html.indexOf('function renderActiveFieldCards(');
console.log(html.slice(start + 1800, start + 3800));
