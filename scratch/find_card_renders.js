const fs = require('fs');

const s = fs.readFileSync('index.html', 'utf8');
const lines = s.split(/\r?\n/);

const matches = [];
lines.forEach((l, idx) => {
  if (l.includes('.name') || l.includes('.desc') || l.includes('formatCardDesc')) {
    if (l.includes('card.') || l.includes('c.') || l.includes('p.') || l.includes('piece.') || l.includes('comm.') || l.includes('formatCardDesc')) {
      matches.push({ line: idx + 1, text: l.trim().slice(0, 100) });
    }
  }
});

console.log(`Total card rendering lines found: ${matches.length}`);
console.log(matches.slice(0, 30));
