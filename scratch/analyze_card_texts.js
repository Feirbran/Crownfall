const fs = require('fs');

function loadCards(file, varName) {
  const code = fs.readFileSync(file, 'utf8');
  const fn = new Function(code + `\nreturn ${varName};`);
  return fn();
}

const alpha = loadCards('cards_alpha.js', 'CARDS_ALPHA');
const beta = loadCards('cards_beta.js', 'CARDS_BETA');
const allCards = { ...alpha, ...beta };

console.log("Analyzing 580 cards...");

const factions = new Set();
const types = new Set();
const slots = new Set();
const moves = new Set();

Object.entries(allCards).forEach(([name, c]) => {
  if (c.faction) factions.add(c.faction);
  if (c.type) types.add(c.type);
  if (c.slot) slots.add(c.slot);
  if (c.move) moves.add(c.move);
});

console.log("Factions:", [...factions]);
console.log("Types:", [...types]);
console.log("Slots:", [...slots]);
console.log("Moves:", [...moves]);

// Show 10 sample cards
console.log("\nSample 10 card names & descs:");
Object.entries(allCards).slice(0, 10).forEach(([name, c]) => {
  console.log(`- ${name} (${c.type}, ${c.cost}M): ${c.desc}`);
});
