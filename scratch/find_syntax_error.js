const fs = require('fs');

const indexHtml = fs.readFileSync('index.html', 'utf8');
const scriptParts = indexHtml.split('<script');
const mainScriptPart = scriptParts.find(p => p.includes('applyLanguage'));
const scriptContent = mainScriptPart.slice(mainScriptPart.indexOf('>') + 1, mainScriptPart.indexOf('</script>'));

const lines = scriptContent.split('\n');

// Find the syntax error by testing line prefixes or binary search
for (let i = 1; i <= lines.length; i += 20) {
  const chunk = lines.slice(0, i).join('\n');
  try {
    new Function(chunk + '\n}');
  } catch (e) {
    if (e.name === 'SyntaxError' && !e.message.includes('Unexpected end of input') && !e.message.includes('Unexpected token')) {
      // test individual lines around i
      for (let j = Math.max(1, i - 30); j <= i + 10; j++) {
        try {
          new Function(lines.slice(0, j).join('\n') + '\n}');
        } catch (inner) {
          if (inner.name === 'SyntaxError' && !inner.message.includes('Unexpected end of input') && !inner.message.includes('Unexpected token')) {
            console.log(`Syntax error around line ${j}:`, inner.message);
            console.log('Lines context:');
            console.log(lines.slice(Math.max(0, j - 5), j + 2).join('\n'));
            process.exit(0);
          }
        }
      }
    }
  }
}

// If not found with dummy close bracket, try direct compilation and inspect error line if available
try {
  new Function(scriptContent);
} catch (e) {
  console.log('Error:', e.message);
  console.log(e.stack);
}
