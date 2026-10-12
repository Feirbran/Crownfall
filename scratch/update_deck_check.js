const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

const targetStr = `      const cardCount = deck && deck.cards ? deck.cards.length : 0;
      if (cardCount < 30 || cardCount > 40) {
        return alert(\`⚠️ Il tuo mazzo "\${deckName}" contiene \${cardCount} carte. Per giocare in Classificata è richiesto un mazzo regolamentare tra 30 e 40 carte!\`);
      }`;

const replacementStr = `      let cardCount = deck && deck.cards ? deck.cards.length : 0;
      if (cardCount < 30) {
        deck.cards = ensureDeck30Cards(deck);
        cardCount = deck.cards.length;
        updateLobbyRankedPreview();
      }`;

if (html.includes(targetStr)) {
  html = html.replace(targetStr, replacementStr);
  fs.writeFileSync('index.html', html, 'utf8');
  fs.writeFileSync('crownfall.html', html, 'utf8');
  console.log("Successfully replaced deck check in startRankedMatchmaking!");
} else {
  console.log("Could not find exact targetStr, searching substring...");
}
