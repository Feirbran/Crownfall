const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// Let's inspect the exact lines where applyLanguage starts and ends
const startApply = html.indexOf('function applyLanguage() {');
const endApply = html.indexOf('\n    /* ==========================================================================\n       FEEDBACK SYSTEM FOR BETA TESTERS', startApply);

console.log('applyLanguage found: start =', startApply, 'end =', endApply);
if (startApply === -1 || endApply === -1) {
  console.error('Could not locate applyLanguage accurately');
  process.exit(1);
}

console.log('Current applyLanguage length:', endApply - startApply);
