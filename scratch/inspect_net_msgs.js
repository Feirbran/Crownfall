const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const regex = /data\.type\s*===?\s*['"]([A-Z_]+)['"]/g;
let m;
const msgTypes = [];
while ((m = regex.exec(html)) !== null) {
  msgTypes.push(m[1]);
}
console.log('Network message types found:', [...new Set(msgTypes)]);
