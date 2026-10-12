const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');

const matches = [];
let re = /userState\.collection\b[^\n;]*/g;
let m;
while ((m = re.exec(content)) !== null) {
  matches.push({ index: m.index, line: content.substring(Math.max(0, m.index - 50), Math.min(content.length, m.index + 150)).replace(/\n/g, ' ') });
}
console.log('userState.collection occurrences:', matches.length);
matches.forEach((x, i) => console.log(i, x.line));
