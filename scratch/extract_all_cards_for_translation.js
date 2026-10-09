const fs = require('fs');

function loadCards(file, varName) {
  const code = fs.readFileSync(file, 'utf8');
  const fn = new Function(code + `\nreturn ${varName};`);
  return fn();
}

const alpha = loadCards('cards_alpha.js', 'CARDS_ALPHA');
const beta = loadCards('cards_beta.js', 'CARDS_BETA');

const allCards = { ...alpha, ...beta };
const names = Object.keys(allCards);
console.log(`Total unique cards: ${names.length}`);

// Sample 5 cards
names.slice(0, 5).forEach(n => {
  console.log(n, '->', allCards[n].desc);
});
