const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');

const matches = [...html.matchAll(/showToast\(\s*([^\)]+)\s*\)/g)];
console.log('Total showToast calls:', matches.length);

const toastStrings = new Set();
matches.forEach(m => {
  const arg = m[1].trim();
  if (arg.startsWith('"') || arg.startsWith("'") || arg.startsWith('`')) {
    toastStrings.add(arg.slice(0, 70));
  }
});

console.log('Unique string toast calls:', toastStrings.size);
toastStrings.forEach(s => console.log('  -', s));
