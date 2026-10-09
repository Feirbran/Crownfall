const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');

const start = html.indexOf('function applyLanguage() {');
const end = html.indexOf('function openFeedbackModal()', start);

const applyLangCode = html.slice(start, end);
console.log('applyLanguage total lines:', applyLangCode.split('\n').length);
// print lines around Deckbuilder and Shop
applyLangCode.split('\n').forEach((l, i) => {
  if (l.includes('deck') || l.includes('shop') || l.includes('pack') || l.includes('pile') || l.includes('clash') || l.includes('overlay')) {
    console.log((i+1) + ': ' + l.trim().slice(0, 90));
  }
});
