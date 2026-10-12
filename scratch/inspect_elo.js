const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const matches = [];
let idx = 0;
while ((idx = html.indexOf('userState.elo', idx)) !== -1) {
  matches.push(idx);
  idx += 13;
}
console.log('userState.elo occurrences:', matches);
matches.forEach(m => console.log(html.slice(m - 40, m + 140).replace(/\n/g, ' ')));
