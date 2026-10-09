const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

const target = "if (authP) authP.innerHTML = isEn ? 'Cloud Authentication & Deck Synchronization.<br>Enter the Dark Fantasy Arena.' : 'Autenticazione Cloud & Deck Synchronization.<br>Entra nell\\'Arena Dark Fantasy.';";
const replacement = 'if (authP) authP.innerHTML = isEn ? "Cloud Authentication & Deck Synchronization.<br>Enter the Dark Fantasy Arena." : "Autenticazione Cloud & Deck Synchronization.<br>Entra nell\'Arena Dark Fantasy.";';

if (!html.includes(target)) {
  console.error('Target not found!');
  process.exit(1);
}

html = html.replace(target, replacement);
fs.writeFileSync('index.html', html, 'utf8');
fs.writeFileSync('crownfall.html', html, 'utf8');
console.log('Fixed authP escape in index.html and crownfall.html!');
