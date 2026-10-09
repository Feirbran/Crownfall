const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');

const start = html.indexOf('function applyLanguage() {');
const end = html.indexOf('function openFeedbackModal()', start);

console.log('applyLanguage length:', end - start);
console.log(html.slice(start, start + 3000));
