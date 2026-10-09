const fs = require('fs');
const path = require('path');

const rawCards = JSON.parse(fs.readFileSync(path.join(__dirname, 'raw_cards.json'), 'utf8'));
const { translateDescription } = require('./test_desc_translation_module.js');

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

let hits = 0;
const hitCards = [];

rawCards.forEach((c, idx) => {
  const translated = translateDescription(c.desc);
  const lower = ' ' + translated.toLowerCase() + ' ';
  const foundWords = [];
  for (const w of itWords) {
    // Regex for word boundary
    const regex = new RegExp(`\\b${w}\\b`, 'i');
    if (regex.test(translated)) {
      foundWords.push(w);
    }
  }
  if (foundWords.length > 0) {
    hits++;
    if (hitCards.length < 20) {
      hitCards.push({
        id: c.italianName,
        orig: c.desc,
        trans: translated,
        words: foundWords
      });
    }
  }
});

console.log(`Cards with Italian words remaining: ${hits} / ${rawCards.length}`);
hitCards.forEach(h => {
  console.log(`\nCard: ${h.id}`);
  console.log(`  Orig:  ${h.orig}`);
  console.log(`  Trans: ${h.trans}`);
  console.log(`  Words: ${h.words.join(', ')}`);
});
