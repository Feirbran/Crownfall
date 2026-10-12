const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const modals = ['modal-starter-kit', 'modal-daily-login', 'modal-ranked-leaderboard', 'modal-tactical-puzzle', 'modal-deck-code'];
for (const m of modals) {
  const idx = html.indexOf(`id="${m}"`);
  console.log(`${m}: index ${idx}`);
  if (idx !== -1) {
    console.log(html.slice(idx - 30, idx + 250));
  }
}
