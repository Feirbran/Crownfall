const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const idx = html.indexOf('id="auth-email"');
console.log(html.slice(Math.max(0, idx - 400), Math.min(html.length, idx + 800)));
