const fs = require('fs');

let codeA = fs.readFileSync('cards_alpha.js', 'utf8');
let codeB = fs.readFileSync('cards_beta.js', 'utf8');

const fnA = new Function(codeA + '; return CARDS_ALPHA;');
const fnB = new Function(codeB + '; return CARDS_BETA;');

const allCards = { ...fnA(), ...fnB() };
const counts = {};

Object.values(allCards).forEach(c => {
  const f = c.faction || 'Neutrale';
  counts[f] = (counts[f] || 0) + 1;
});

console.log("Card counts by faction:", counts);
