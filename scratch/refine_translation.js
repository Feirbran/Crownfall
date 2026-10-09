const fs = require('fs');
const path = require('path');

const rawCards = JSON.parse(fs.readFileSync(path.join(__dirname, 'raw_cards.json'), 'utf8'));

// Load test_desc_translation_module.js
let code = fs.readFileSync(path.join(__dirname, 'test_desc_translation_module.js'), 'utf8');

// Words to check
const itWords = [
  'quando', 'infligge', 'danno', 'danni', 'nemico', 'nemici', 'alleato', 'alleati',
  'turno', 'turni', 'round', 'subisce', 'subiscono', 'bersaglio', 'bersagli',
  'muove', 'muovono', 'ottieni', 'ottengono', 'pesca', 'pescare', 'casella', 'caselle',
  'altare', 'altari', 'spacca', 'corazza', 'armatura', 'spinge', 'spinto', 'spinta',
  'urto', 'voragine', 'mischia', 'gittata', 'contrattacco', 'allungo', 'presidio',
  'morte', 'entra', 'gioco', 'mano', 'mazzo', 'grimorio', 'cimitero', 'sangue',
  'monete', 'sacrifica', 'sacrificio', 'blocco', 'muro', 'struttura', 'truppa',
  'unità', 'cura', 'ripara', 'ripristina', 'scarta', 'distrugge', 'conferisce',
  'rimuove', 'azzera', 'riduce', 'primo', 'secondo', 'prossimo', 'proprio',
  'qualsiasi', 'tutti', 'tutte', 'tutto', 'ogni', 'ciascun', 'ciascuno', 'ciascuna',
  'fino', 'dopo', 'prima', 'mentre', 'invece', 'anziché', 'senza', 'contro',
  'verso', 'sopra', 'sotto', 'dietro', 'davanti', 'presso', 'entro', 'oltre',
  'attacco', 'attacchi', 'difesa', 'salute', 'vita', 'ferita', 'ferite'
];

const { translateDescription } = require('./test_desc_translation_module.js');

// Count frequencies of remaining Italian words
const freq = {};
rawCards.forEach(c => {
  const trans = translateDescription(c.desc);
  for (const w of itWords) {
    const regex = new RegExp(`\\b${w}\\b`, 'gi');
    const matches = trans.match(regex);
    if (matches) {
      freq[w.toLowerCase()] = (freq[w.toLowerCase()] || 0) + matches.length;
    }
  }
});

const sorted = Object.entries(freq).sort((a, b) => b[1] - a[1]);
console.log('Top remaining Italian words and their frequency:');
sorted.forEach(([w, count]) => console.log(`  ${w}: ${count}`));
