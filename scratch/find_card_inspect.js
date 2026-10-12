const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');

const terms = ['inspectCard', 'showCardDetail', 'openCardModal', 'showCardPreview', 'card-preview', 'card-inspect', 'card-detail', 'mtg-card'];
terms.forEach(t => {
  let idx = 0;
  let count = 0;
  while ((idx = content.indexOf(t, idx)) !== -1) {
    count++;
    if (count <= 3) {
      console.log(`[${t}] at ${idx}:`, content.substring(Math.max(0, idx - 40), Math.min(content.length, idx + 120)).replace(/\n/g, ' '));
    }
    idx += t.length;
  }
  console.log(`Total for [${t}]: ${count}`);
});
