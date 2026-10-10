const fs = require('fs');
const s = fs.readFileSync('index.html', 'utf8');
let pos = 0;
while (true) {
  const idx = s.indexOf('quests-modal', pos);
  if (idx === -1) break;
  console.log('Pos:', idx, 'Snippet:', s.substring(idx - 15, idx + 40).replace(/\n/g, ' '));
  pos = idx + 12;
}
