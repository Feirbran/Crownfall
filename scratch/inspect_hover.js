const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');
const idx = html.indexOf('function showHoverCard(');
if (idx !== -1) {
  console.log(html.slice(idx, idx + 2500));
} else {
  console.log('showHoverCard not found directly, searching for showHover');
  const matches = [...html.matchAll(/function\s+([a-zA-Z0-9_]*Hover[a-zA-Z0-9_]*)\s*\(/g)];
  console.log('Hover functions:', matches.map(m => m[1]));
}
