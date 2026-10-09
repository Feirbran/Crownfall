const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

function showFn(name) {
  const p = html.indexOf('function ' + name + '(');
  if (p === -1) {
    console.log('NOT FOUND:', name);
    return;
  }
  const nextFn = html.indexOf('\n    function ', p + 10);
  console.log(`=== FUNCTION: ${name} [start: ${p}] ===`);
  console.log(html.slice(p, nextFn !== -1 ? nextFn : p + 1500));
}

showFn('getLobbyMoveLabel');
showFn('renderLobbyCommanderCard');
showFn('showVictoryModal');
showFn('renderGroupedCards');
