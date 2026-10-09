const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');
const p = html.indexOf('function applyLanguage() {');
const pEnd = html.indexOf('function openFeedbackModal()');
const e = html.lastIndexOf('}', pEnd);
const applyCode = html.slice(p, e + 1);

const lines = applyCode.split('\n');
lines.forEach((l, i) => {
  if (l.includes('Arena')) {
    console.log(`${i+1}: ${l}`);
  }
});
