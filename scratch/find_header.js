const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

// Find logo or brand
const matches = [];
const lines = html.split('\n');
lines.forEach((l, idx) => {
  if (l.includes('CROWNFALL') && (l.includes('class=') || l.includes('header') || l.includes('nav') || l.includes('div class='))) {
    matches.push(`${idx + 1}: ${l.trim()}`);
  }
});

console.log('--- CROWNFALL BRAND MATCHES ---');
console.log(matches.slice(0, 10).join('\n'));
