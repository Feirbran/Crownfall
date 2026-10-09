const fs = require('fs');
const alphaCode = fs.readFileSync('cards_alpha.js', 'utf8');
const betaCode = fs.readFileSync('cards_beta.js', 'utf8');

const CARDS_ALPHA = new Function(alphaCode + '; return CARDS_ALPHA;')();
const CARDS_BETA = new Function(betaCode + '; return CARDS_BETA;')();

const allCards = { ...CARDS_ALPHA, ...CARDS_BETA };
console.log('Total cards in DB:', Object.keys(allCards).length);

// Print a few cards from each category/faction to see Italian syntax patterns
const sampleKeys = Object.keys(allCards).slice(0, 15);
sampleKeys.forEach(k => {
  const c = allCards[k];
  console.log(`[${k}] (${c.faction}, ${c.type}, cost:${c.cost}): ${c.desc}`);
});
