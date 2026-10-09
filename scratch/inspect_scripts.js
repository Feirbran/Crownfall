const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');
const scriptRegex = /<script\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/gi;
let match;
console.log('Script tags found:');
while ((match = scriptRegex.exec(html)) !== null) {
  console.log('  -', match[1]);
}
