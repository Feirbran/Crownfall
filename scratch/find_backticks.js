const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');
const p = html.indexOf('function applyLanguage() {');
const pEnd = html.indexOf('function openFeedbackModal()');
const applyCode = html.slice(p, pEnd);

const lines = applyCode.split('\n');
lines.forEach((l, idx) => {
  if (l.includes('\\`') || l.includes('\\$')) {
    console.log(`${idx+1}: ${l}`);
  }
});
