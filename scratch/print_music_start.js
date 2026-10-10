const fs = require('fs');
const s = fs.readFileSync('index.html', 'utf8');
const lines = s.split('\n');
console.log('--- Lines 11080 - 11130 ---');
for (let i = 11080; i < 11130; i++) {
  console.log(`${i+1}: ${lines[i]}`);
}
