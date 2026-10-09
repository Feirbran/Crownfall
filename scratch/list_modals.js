const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');

const modalRegex = /<(?:div|section)\s+id=["']([^"']*(?:modal|overlay)[^"']*)["'][^>]*>/gi;
let match;
const modals = [];
while ((match = modalRegex.exec(html)) !== null) {
  modals.push(match[1]);
}
console.log('Modals and overlays found:', modals);
