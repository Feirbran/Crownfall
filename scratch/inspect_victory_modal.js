const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');

const start = html.indexOf('function showVictoryModal(');
if (start !== -1) {
  console.log(html.slice(start, start + 1800));
} else {
  const m = html.match(/function\s+[a-zA-Z0-9_]*Victory[a-zA-Z0-9_]*\s*\(/);
  console.log('Matches:', m ? m[0] : 'None');
}
