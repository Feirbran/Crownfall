const fs = require('fs');
const path = require('path');

const alphaCode = fs.readFileSync(path.join(__dirname, '../cards_alpha.js'), 'utf8');
const betaCode = fs.readFileSync(path.join(__dirname, '../cards_beta.js'), 'utf8');
const CARDS_ALPHA = new Function(alphaCode + '; return CARDS_ALPHA;')();
const CARDS_BETA = new Function(betaCode + '; return CARDS_BETA;')();
const allCards = { ...CARDS_ALPHA, ...CARDS_BETA };

// Check descriptions that need translation
const entries = Object.entries(allCards);
console.log('Sample Italian descriptions from various card types:');
const types = ['altar', 'unit', 'spell', 'reaction'];
types.forEach(t => {
  console.log(`\n--- TYPE: ${t} ---`);
  entries.filter(([_, c]) => c.type === t).slice(0, 5).forEach(([name, c]) => {
    console.log(`[${name}]: "${c.desc}"`);
  });
});
