const fs = require('fs');
const path = require('path');

const alphaCode = fs.readFileSync(path.join(__dirname, '../cards_alpha.js'), 'utf8');
const betaCode = fs.readFileSync(path.join(__dirname, '../cards_beta.js'), 'utf8');
const CARDS_ALPHA = new Function(alphaCode + '; return CARDS_ALPHA;')();
const CARDS_BETA = new Function(betaCode + '; return CARDS_BETA;')();
const allCards = { ...CARDS_ALPHA, ...CARDS_BETA };

// List all 560 card names and their descriptions to a JSON file so we can process and translate cleanly
const cardEntries = Object.entries(allCards).map(([name, c]) => ({
  id: name,
  italianName: name,
  faction: c.faction,
  type: c.type,
  cost: c.cost,
  bloodCost: c.bloodCost || 0,
  rarity: c.rarity,
  desc: c.desc
}));

fs.writeFileSync(path.join(__dirname, 'raw_cards.json'), JSON.stringify(cardEntries, null, 2), 'utf8');
console.log('Saved raw_cards.json with', cardEntries.length, 'cards.');
