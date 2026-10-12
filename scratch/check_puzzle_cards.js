const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');
const pz1Cards = ["Fendente d'Urto", "Picchiere di Guardia", "Dardo d'Acqua"];
pz1Cards.forEach(c => {
  console.log(c, 'found in index.html:', content.indexOf(c));
});
