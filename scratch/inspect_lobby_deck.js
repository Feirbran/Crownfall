const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const sIdx = html.indexOf('function onLobbyDeckChanged');
console.log(html.slice(sIdx - 400, sIdx + 1200));
