const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const ids = ['card-summon-overlay', 'initiative-overlay', 'combat-clash-overlay', 'arena-intro-banner'];
for (const id of ids) {
  const idx = html.indexOf(`id="${id}"`);
  console.log(`=== ${id} ===`);
  if (idx !== -1) console.log(html.slice(idx - 20, idx + 120));
}
