const fs = require('fs');
const path = require('path');

let html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');

// Replace line 8806 text
html = html.replace(
  "if (guestBtn) guestBtn.textContent = isEn ? 'PLAY AS GUEST (OFFLINE)' : 'GIOCA COME OSPITE (OFFLINE)';",
  "if (guestBtn) guestBtn.textContent = isEn ? '⚔️ PLAY NOW (INSTANT GUEST ACCESS)' : '⚔️ GIOCA SUBITO (ACCESSO OSPITE IMMEDIATO)';"
);

// Remove the duplicate const guestBtn block
html = html.replace(
  "const guestBtn = document.querySelector('#pane-auth button.btn-gold');\n      if (guestBtn) guestBtn.textContent = isEn ? '⚔️ PLAY NOW (INSTANT GUEST ACCESS)' : '⚔️ GIOCA SUBITO (ACCESSO OSPITE IMMEDIATO)';\n",
  ""
);

fs.writeFileSync(path.join(__dirname, '../index.html'), html, 'utf8');
fs.writeFileSync(path.join(__dirname, '../crownfall.html'), html, 'utf8');

console.log('Fixed duplicate guestBtn declaration!');
