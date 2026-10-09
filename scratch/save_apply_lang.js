const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');

const start = html.indexOf('function applyLanguage() {');
const end = html.indexOf('function openFeedbackModal()', start);

fs.writeFileSync('scratch/current_apply_language.js', html.slice(start, end), 'utf8');
console.log('Saved current applyLanguage to scratch/current_apply_language.js');
