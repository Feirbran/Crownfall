const fs = require('fs');
const path = require('path');
const cardsI18n = require(path.join(__dirname, '../cards_i18n.js')).CARDS_I18N;

const keys = Object.keys(cardsI18n);
console.log('Total entries:', keys.length);
console.log('First 5 entries:');
keys.slice(0, 5).forEach(k => console.log(k, '=>', cardsI18n[k]));

console.log('Entries 100-105:');
keys.slice(100, 105).forEach(k => console.log(k, '=>', cardsI18n[k]));

console.log('Entries 300-305:');
keys.slice(300, 305).forEach(k => console.log(k, '=>', cardsI18n[k]));
