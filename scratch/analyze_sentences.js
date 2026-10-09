const fs = require('fs');
const path = require('path');

const alphaCode = fs.readFileSync(path.join(__dirname, '../cards_alpha.js'), 'utf8');
const betaCode = fs.readFileSync(path.join(__dirname, '../cards_beta.js'), 'utf8');
const CARDS_ALPHA = new Function(alphaCode + '; return CARDS_ALPHA;')();
const CARDS_BETA = new Function(betaCode + '; return CARDS_BETA;')();
const allCards = { ...CARDS_ALPHA, ...CARDS_BETA };

// Collect all unique clauses/sentences across all 560 cards
const sentences = new Set();
for (const [name, c] of Object.entries(allCards)) {
  const parts = c.desc.split(/(?<=[.;])\s+/);
  parts.forEach(p => sentences.add(p.trim()));
}
console.log('Total unique clauses/sentences across 560 cards:', sentences.size);
