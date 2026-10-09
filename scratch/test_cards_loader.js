const fs = require('fs');

function loadCards(file, varName) {
  const code = fs.readFileSync(file, 'utf8');
  const fn = new Function(code + `\nreturn ${varName};`);
  return fn();
}

const alpha = loadCards('cards_alpha.js', 'CARDS_ALPHA');
const beta = loadCards('cards_beta.js', 'CARDS_BETA');
const allCards = { ...alpha, ...beta };

console.log("Card names count:", Object.keys(allCards).length);
