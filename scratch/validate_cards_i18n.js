const fs = require('fs');
const path = require('path');

const mod = require(path.join(__dirname, '../cards_i18n.js')).CARDS_I18N;
const keys = Object.keys(mod);
console.log('Total cards in cards_i18n.js:', keys.length);

let italianWordCount = 0;
const itWords = [
  'quando', 'infligge', 'danno', 'danni', 'nemico', 'nemici', 'alleato', 'alleati',
  'turno', 'turni', 'subisce', 'subiscono', 'bersaglio', 'bersagli', 'muove', 'muovono',
  'ottieni', 'ottengono', 'pesca', 'pescare', 'casella', 'caselle', 'altare', 'altari',
  'spacca', 'corazza', 'armatura', 'spinge', 'spinto', 'spinta', 'urto', 'voragine',
  'mischia', 'gittata', 'contrattacco', 'allungo', 'presidio', 'morte', 'entra', 'gioco',
  'mano', 'mazzo', 'grimorio', 'cimitero', 'sangue', 'monete', 'sacrifica', 'sacrificio',
  'blocco', 'muro', 'struttura', 'truppa', 'unità', 'cura', 'ripara', 'ripristina',
  'scarta', 'distrugge', 'conferisce', 'rimuove', 'azzera', 'riduce', 'primo', 'secondo',
  'prossimo', 'proprio'
];

for (const [k, v] of Object.entries(mod)) {
  const d = (v.desc || '').toLowerCase();
  for (const w of itWords) {
    if (new RegExp('\\b' + w + '\\b', 'i').test(d)) {
      italianWordCount++;
      console.log(`Italian word "${w}" found in [${k}]: ${v.desc}`);
      break;
    }
  }
}

console.log('Cards with Italian words in desc:', italianWordCount);
