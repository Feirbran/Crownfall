const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const sIdx = html.indexOf('function renderOpenRoomsList');
console.log(html.slice(sIdx + 1500, sIdx + 3000));
