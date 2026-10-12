const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');

function searchPatterns(patterns) {
  patterns.forEach(p => {
    let re = new RegExp(p, 'g');
    let matches = [];
    let match;
    while ((match = re.exec(content)) !== null) {
      const start = Math.max(0, match.index - 100);
      const end = Math.min(content.length, match.index + match[0].length + 100);
      matches.push({
        index: match.index,
        snippet: content.substring(start, end).replace(/\n/g, ' ')
      });
      if (matches.length >= 5) break;
    }
    console.log(`\n=== Pattern: ${p} (${matches.length} matches shown) ===`);
    matches.forEach(m => console.log('  ...', m.snippet, '...'));
  });
}

searchPatterns([
  'CARDS_ALPHA',
  'CARDS_BETA',
  'collection',
  'unlocked',
  'starter',
  'sblocc',
  'flavor',
  'flavour',
  'CARD_DATABASE',
  'CARDS_DB'
]);
