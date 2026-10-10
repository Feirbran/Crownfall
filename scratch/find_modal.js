const fs = require('fs');
const s = fs.readFileSync('index.html', 'utf8');
const idx = s.indexOf('quests-modal');
console.log('Index:', idx);
console.log(s.substring(idx - 30, idx + 300));
