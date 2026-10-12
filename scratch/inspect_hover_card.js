const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');

function printOccurrences(str) {
  let idx = 0;
  while ((idx = content.indexOf(str, idx)) !== -1) {
    console.log(`\n=== "${str}" at ${idx} ===`);
    console.log(content.substring(Math.max(0, idx - 100), Math.min(content.length, idx + 400)).replace(/\n/g, ' '));
    idx += str.length;
  }
}

printOccurrences('hover-card-preview');
