const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');
const matches = [...html.matchAll(/RARITY_NAMES_EN/g)];
console.log('Matches for RARITY_NAMES_EN:', matches.length);
if (matches.length > 0) {
  const lines = html.split('\n');
  lines.forEach((l, idx) => {
    if (l.includes('RARITY_NAMES_EN')) console.log((idx+1) + ': ' + l.trim());
  });
}
