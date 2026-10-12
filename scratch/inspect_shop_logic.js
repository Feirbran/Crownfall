const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');

function searchSnippets(query) {
  let idx = 0;
  while ((idx = content.indexOf(query, idx)) !== -1) {
    console.log(`\n=== "${query}" at ${idx} ===`);
    console.log(content.substring(Math.max(0, idx - 100), Math.min(content.length, idx + 400)).replace(/\n/g, ' '));
    idx += query.length;
  }
}

searchSnippets('openBoosterPack');
searchSnippets('buyPack');
searchSnippets('Busta');
searchSnippets('packCards');
