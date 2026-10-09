const fs = require('fs');

const s = fs.readFileSync('index.html', 'utf8');
const lines = s.split(/\r?\n/);

const loreLines = lines.slice(5540, 6246);
console.log("Total lore lines:", loreLines.length);

loreLines.forEach((l, i) => {
  if (l.includes('<h1') || l.includes('<h2') || l.includes('<h3') || l.includes('section class')) {
    console.log(`Line ${5541 + i}: ${l.trim()}`);
  }
});
