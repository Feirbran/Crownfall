const fs = require('fs');
const vm = require('vm');

const indexHtml = fs.readFileSync('index.html', 'utf8');
const scriptParts = indexHtml.split('<script');
const mainScriptPart = scriptParts.find(p => p.includes('applyLanguage'));
const scriptContent = mainScriptPart.slice(mainScriptPart.indexOf('>') + 1, mainScriptPart.indexOf('</script>'));

try {
  new vm.Script(scriptContent, { filename: 'script.js' });
  console.log('Valid script!');
} catch (e) {
  console.error('VM Syntax error:', e.message);
  console.error(e.stack);
}
