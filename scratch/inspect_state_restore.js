const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');

const idx = 697694;
console.log(content.substring(idx - 100, idx + 1800));
