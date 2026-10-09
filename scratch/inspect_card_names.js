const fs = require('fs');
const path = require('path');
const cardsI18n = require(path.join(__dirname, '../cards_i18n.js')).CARDS_I18N;
const alphaCode = fs.readFileSync(path.join(__dirname, '../cards_alpha.js'), 'utf8');
const betaCode = fs.readFileSync(path.join(__dirname, '../cards_beta.js'), 'utf8');
const CARDS_ALPHA = new Function(alphaCode + '; return CARDS_ALPHA;')();
const CARDS_BETA = new Function(betaCode + '; return CARDS_BETA;')();
const allCards = { ...CARDS_ALPHA, ...CARDS_BETA };

console.log('Cards in I18N vs DB:');
let missingInI18n = 0;
let unchangedNames = 0;
const itWordsInName = [' di ', ' del ', ' della ', ' dei ', ' delle ', ' degli ', ' da ', ' con ', ' e ', ' il ', ' la ', ' le ', ' i ', ' gli '];

for (const [k, c] of Object.entries(allCards)) {
  const trans = cardsI18n[k];
  if (!trans) {
    missingInI18n++;
    console.log('Missing card:', k);
  } else {
    const enName = trans.name || '';
    const lower = ' ' + enName.toLowerCase() + ' ';
    for (const w of itWordsInName) {
      if (lower.includes(w)) {
        console.log(`Italian preposition in card name: "${k}" -> "${enName}"`);
        unchangedNames++;
        break;
      }
    }
  }
}

console.log('Missing cards:', missingInI18n);
console.log('Card names with Italian prepositions:', unchangedNames);
