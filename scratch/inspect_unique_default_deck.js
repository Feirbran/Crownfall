const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');

const defaultDeckMatch = content.match(/const defaultBaseDeck = \[\s*([\s\S]*?)\s*\];/);
if (defaultDeckMatch) {
  const list = defaultDeckMatch[1].split(',').map(s => s.trim().replace(/['"]/g, '')).filter(Boolean);
  const unique = [...new Set(list)];
  console.log('Unique cards in defaultBaseDeck (' + unique.length + '):', unique);
}
