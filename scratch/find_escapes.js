const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

const matches = [...html.matchAll(/\\\\'/g)];
console.log('Total occurrences of \\\\\':', matches.length);

for (const m of matches) {
  const pos = m.index;
  const start = html.lastIndexOf('\n', pos);
  const end = html.indexOf('\n', pos);
  console.log(html.slice(start + 1, end).trim());
}
