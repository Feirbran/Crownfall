const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const matches = [...html.matchAll(/id="([^"]*admin[^"]*)"/gi)].map(m => m[1]);
console.log('Admin IDs:', matches);
