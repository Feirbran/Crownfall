const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

function printSection(title, startStr, endStr) {
  const s = html.indexOf(startStr);
  if (s === -1) {
    console.log(`[${title}] NOT FOUND`);
    return;
  }
  const e = endStr ? html.indexOf(endStr, s) : s + 2000;
  console.log(`=== ${title} ===`);
  console.log(html.slice(s, e !== -1 ? e : s + 2000));
}

// 1. Pane Auth
printSection('PANE-AUTH', 'id="pane-auth"', 'id="pane-lore"');

// 2. Pane Home
printSection('PANE-HOME', 'id="pane-home"', 'id="pane-deck"');

// 3. Pane Deck
printSection('PANE-DECK HEADER & TRAY', 'id="pane-deck"', 'class="arena-cards-grid"');

// 4. Pane Battle Lobby
printSection('PANE-BATTLE-LOBBY', 'id="pane-battle-lobby"', 'id="pane-battle"');

// 5. Pane Battle
printSection('PANE-BATTLE HUD', 'id="pane-battle"', 'class="board-container"');

// 6. Pane Packs
printSection('PANE-PACKS', 'id="pane-packs"', '<script');
