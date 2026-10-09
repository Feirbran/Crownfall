const fs = require('fs');
const path = require('path');

const alphaCode = fs.readFileSync(path.join(__dirname, '../cards_alpha.js'), 'utf8');
const betaCode = fs.readFileSync(path.join(__dirname, '../cards_beta.js'), 'utf8');
const CARDS_ALPHA = new Function(alphaCode + '; return CARDS_ALPHA;')();
const CARDS_BETA = new Function(betaCode + '; return CARDS_BETA;')();

const allCards = { ...CARDS_ALPHA, ...CARDS_BETA };
console.log('Cards count:', Object.keys(allCards).length);

// Analyze all factions
const factions = {};
const types = {};
for (const [id, c] of Object.entries(allCards)) {
  factions[c.faction] = (factions[c.faction] || 0) + 1;
  types[c.type] = (types[c.type] || 0) + 1;
}
console.log('Factions:', factions);
console.log('Types:', types);
