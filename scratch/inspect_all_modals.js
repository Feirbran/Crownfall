const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const regex = /id="([^"]+)"[^>]*class="[^"]*battle-modal-backdrop[^"]*"/g;
let m;
while ((m = regex.exec(html)) !== null) {
  console.log('Modal ID:', m[1]);
}

const regex2 = /class="[^"]*battle-modal-backdrop[^"]*"[^>]*id="([^"]+)"/g;
while ((m = regex2.exec(html)) !== null) {
  console.log('Modal ID (alt):', m[1]);
}
