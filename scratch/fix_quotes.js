const fs = require('fs');

let s = fs.readFileSync('index.html', 'utf8');
s = s.replace("hand: ['Carica d'Acciaio']", 'hand: ["Carica d\'Acciaio"]');
fs.writeFileSync('index.html', s, 'utf8');
fs.writeFileSync('crownfall.html', s, 'utf8');

console.log("Quotes fixed successfully!");
