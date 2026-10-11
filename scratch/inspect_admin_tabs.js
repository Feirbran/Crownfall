const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const idx = html.indexOf('id="btn-admin-tab-users"');
console.log(html.slice(idx - 200, idx + 1200));
