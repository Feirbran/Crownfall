const fs = require('fs');

const indexHtml = fs.readFileSync('index.html', 'utf8');
const crownfallHtml = fs.readFileSync('crownfall.html', 'utf8');

console.log('Parity check: index.html length:', indexHtml.length, '| crownfall.html length:', crownfallHtml.length);
if (indexHtml === crownfallHtml) {
  console.log('PASS: index.html and crownfall.html are 100% byte-for-byte identical!');
} else {
  console.error('FAIL: index.html and crownfall.html differ!');
  process.exit(1);
}

// Extract script #6 (main script) and check syntax
const scriptParts = indexHtml.split('<script');
const mainScriptPart = scriptParts.find(p => p.includes('applyLanguage'));
const scriptContent = mainScriptPart.slice(mainScriptPart.indexOf('>') + 1, mainScriptPart.indexOf('</script>'));

try {
  new Function(scriptContent);
  console.log('PASS: Main script syntax is 100% valid!');
} catch (e) {
  console.error('FAIL: Script syntax error:', e);
  process.exit(1);
}
