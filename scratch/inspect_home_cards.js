const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

let idx = 0;
let cardCount = 0;
while ((idx = html.indexOf('<div class="eng-card"', idx)) !== -1) {
  cardCount++;
  console.log(`=== CARD ${cardCount} ===`);
  console.log(html.slice(idx, idx + 800));
  idx += 20;
}
