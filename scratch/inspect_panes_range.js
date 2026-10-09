const fs = require('fs');

const s = fs.readFileSync('index.html', 'utf8');
const lines = s.split(/\r?\n/);

function getPaneLines(paneId) {
  const start = lines.findIndex(l => l.includes(`id="${paneId}"`));
  if (start === -1) return [];
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i++) {
    if (lines[i].includes('class="pane') || lines[i].includes('class="battle-modal-backdrop') || lines[i].includes('<script>')) {
      end = i;
      break;
    }
  }
  return { start: start + 1, end: end, count: end - start };
}

['pane-lore', 'pane-tutorial', 'pane-deck', 'pane-packs', 'pane-home'].forEach(p => {
  console.log(p, getPaneLines(p));
});
