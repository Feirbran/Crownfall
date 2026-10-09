const fs = require('fs');

const s = fs.readFileSync('index.html', 'utf8');
const lines = s.split(/\r?\n/);

lines.forEach((l, i) => {
  if (l.includes('function renderHand') || l.includes('function renderPieces') || l.includes('function showCardPlayedBanner')) {
    console.log(i + 1, l);
  }
});
