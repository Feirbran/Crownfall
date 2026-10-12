const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');
const isCRLF = html.includes('\r\n');
html = html.replace(/\r\n/g, '\n');

const sIdx = html.indexOf('function startRankedMatchmaking() {');
const target = html.slice(sIdx, sIdx + 400);
console.log('Target snippet:', target);

const oldPart = `      const cardCount = deck && deck.cards ? deck.cards.length : 0;
      if (cardCount < 30 || cardCount > 40) {
        return alert(\`⚠️ Il tuo mazzo "\${deckName}" contiene \${cardCount} carte. Per giocare in Classificata è richiesto un mazzo regolamentare tra 30 e 40 carte!\`);
      }`;

const newPart = `      let cardCount = deck && deck.cards ? deck.cards.length : 0;
      if (cardCount < 30) {
        deck.cards = ensureDeck30Cards(deck);
        cardCount = deck.cards.length;
        updateLobbyRankedPreview();
      }`;

if (html.includes(oldPart)) {
  html = html.replace(oldPart, newPart);
  if (isCRLF) html = html.replace(/\n/g, '\r\n');
  fs.writeFileSync('index.html', html, 'utf8');
  fs.writeFileSync('crownfall.html', html, 'utf8');
  console.log("SUCCESSFULLY replaced deck check in startRankedMatchmaking!");
} else {
  console.log("oldPart not found!");
}
