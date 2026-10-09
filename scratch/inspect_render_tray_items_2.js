const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');

const start = html.indexOf('function renderTray(');
console.log(html.slice(start + 4500, start + 7000));
