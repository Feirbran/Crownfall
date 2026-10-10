const fs = require('fs');
const alpha = fs.readFileSync('cards_alpha.js', 'utf8');
const testDeck = [
  'Altare', 'Recluta di Leva', 'Scudiero Rovinato', 'Segugio Randagio', 'Sentinella delle Mura',
  'Mercenario Veterano', 'Giavellottiere Cieco', 'Esploratore delle Cripte',
  'Frantumare la Pietra', 'Marcia Forzata'
];
testDeck.forEach(name => {
  const match = alpha.includes('"' + name + '":');
  console.log(name, match ? 'EXISTS IN ALPHA' : 'MISSING');
});
