const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');

const functionsToInspect = [
  'renderCardHTML',
  'renderHand',
  'renderPieces',
  'showCardHover',
  'showRiteHoverCard',
  'renderActiveFieldCards',
  'renderDeckBuilder',
  'renderTray',
  'renderPileModal',
  'updateHUD',
  'updatePhaseUI',
  'renderCombatLog'
];

functionsToInspect.forEach(fn => {
  const re = new RegExp(`function\\s+${fn}\\s*\\(`, 'g');
  const match = re.exec(html);
  if (match) {
    console.log(`Found function ${fn} at index ${match.index}`);
  } else {
    console.log(`Function ${fn} NOT found`);
  }
});
