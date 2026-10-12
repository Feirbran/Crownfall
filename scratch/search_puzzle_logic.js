const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');

function searchSnippet(pattern) {
  let idx = 0;
  while ((idx = content.indexOf(pattern, idx)) !== -1) {
    console.log(`\n=== "${pattern}" at ${idx} ===`);
    console.log(content.substring(Math.max(0, idx - 100), Math.min(content.length, idx + 400)).replace(/\n/g, ' '));
    idx += pattern.length;
  }
}

searchSnippet('puzzle');
searchSnippet('openPuzzleModal');
searchSnippet('sfida del giorno');
