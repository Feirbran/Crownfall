const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');
const p = html.indexOf('function applyLanguage() {');
const pEnd = html.indexOf('function openFeedbackModal()');
let applyCode = html.slice(p, pEnd);

// Replace \` with ` and \${ with ${
applyCode = applyCode.replace(/\\`/g, '`');
applyCode = applyCode.replace(/\\\${/g, '${');

html = html.slice(0, p) + applyCode + html.slice(pEnd);
fs.writeFileSync('index.html', html, 'utf8');
fs.writeFileSync('crownfall.html', html, 'utf8');
console.log('Unescaped backticks in applyLanguage!');
