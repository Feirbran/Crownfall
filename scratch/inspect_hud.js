const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const pos = html.indexOf('function updateHUD(');
const end = html.indexOf('function updatePhaseUI(', pos);
console.log(html.slice(pos, end));
