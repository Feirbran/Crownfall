const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

const broken = `html += '<td style="padding:8px 10px; font-family:\'Cinzel\',monospace; font-weight:700; color:var(--gold-primary);">' + k.key + '</td>';`;
const fixed = `html += '<td style="padding:8px 10px; font-family:Cinzel,monospace; font-weight:700; color:var(--gold-primary);">' + k.key + '</td>';`;

if (!html.includes(broken)) {
  console.error("ERRORE: broken string non trovata!");
  process.exit(1);
}

html = html.replace(broken, fixed);

html = html.replace(/\r?\n/g, '\r\n');

fs.writeFileSync('index.html', html, 'utf8');
fs.writeFileSync('crownfall.html', html, 'utf8');

console.log("SUCCESS: Fixed Cinzel quote in index.html and crownfall.html!");
