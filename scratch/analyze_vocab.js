const fs = require('fs');
const path = require('path');

const alphaCode = fs.readFileSync(path.join(__dirname, '../cards_alpha.js'), 'utf8');
const betaCode = fs.readFileSync(path.join(__dirname, '../cards_beta.js'), 'utf8');
const CARDS_ALPHA = new Function(alphaCode + '; return CARDS_ALPHA;')();
const CARDS_BETA = new Function(betaCode + '; return CARDS_BETA;')();
const allCards = { ...CARDS_ALPHA, ...CARDS_BETA };

// Collect vocabulary
const cardNames = Object.keys(allCards);
console.log('Total card names:', cardNames.length);

// Analyze words in names
const nameWords = new Set();
cardNames.forEach(name => {
  name.split(/\s+/).forEach(w => nameWords.add(w.replace(/[^a-zA-ZàèéìòùÀÈÉÌÒÙ']/g, '')));
});
console.log('Unique words in card names:', nameWords.size);
