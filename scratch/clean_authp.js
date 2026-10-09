const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

const p = html.indexOf('if (authP)');
const endOfLine = html.indexOf('\r\n', p);

const cleanLine = 'if (authP) authP.innerHTML = isEn ? "Cloud Authentication & Deck Synchronization.<br>Enter the Dark Fantasy Arena." : "Autenticazione Cloud & Deck Synchronization.<br>Entra nell\'Arena Dark Fantasy.";';

html = html.slice(0, p) + cleanLine + html.slice(endOfLine);

fs.writeFileSync('index.html', html, 'utf8');
fs.writeFileSync('crownfall.html', html, 'utf8');
console.log('Replaced cleanly!');
