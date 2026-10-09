const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');
const cardsI18n = fs.readFileSync('cards_i18n.js', 'utf8');

console.log('COMMANDERS_I18N in index.html:', html.includes('COMMANDERS_I18N'));
console.log('COMMANDERS_I18N in cards_i18n.js:', cardsI18n.includes('COMMANDERS_I18N'));
console.log('Matches for COMMANDERS_I18N in index.html:', (html.match(/COMMANDERS_I18N/g) || []).length);
