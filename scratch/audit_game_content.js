const fs = require('fs');

const s = fs.readFileSync('index.html', 'utf8');
const lines = s.split(/\r?\n/);

console.log("=== 1. AUDIT PANES ===");
const panes = [];
lines.forEach((l, idx) => {
  const m = l.match(/id="pane-([^"]+)"/);
  if (m) panes.push({ line: idx + 1, pane: m[1] });
});
console.log(panes);

console.log("\n=== 2. AUDIT CARDS FILES ===");
let cardsAlpha = {};
let cardsBeta = {};
try {
  eval(fs.readFileSync('cards_alpha.js', 'utf8'));
  cardsAlpha = CARDS_ALPHA || {};
} catch(e) { console.log("cards_alpha load error:", e.message); }

try {
  eval(fs.readFileSync('cards_beta.js', 'utf8'));
  cardsBeta = CARDS_BETA || {};
} catch(e) { console.log("cards_beta load error:", e.message); }

const alphaCount = Object.keys(cardsAlpha).length;
const betaCount = Object.keys(cardsBeta).length;
console.log(`CARDS_ALPHA total cards: ${alphaCount}`);
console.log(`CARDS_BETA total cards: ${betaCount}`);
console.log(`Total unique cards in DB: ${alphaCount + betaCount}`);

console.log("\nSample Alpha card:", Object.values(cardsAlpha)[0]);
console.log("\nSample Beta card:", Object.values(cardsBeta)[0]);
