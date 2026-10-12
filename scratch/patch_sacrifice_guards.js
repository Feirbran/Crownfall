const fs = require('fs');

let content = fs.readFileSync('index.html', 'utf8');
const isCrlf = content.includes('\r\n');
const eol = isCrlf ? '\r\n' : '\n';

function normalizeEol(str) {
  return str.replace(/\r\n/g, '\n').replace(/\n/g, eol);
}

// 1. Guard in bumpPiece for style.setProperty
const oldBump = normalizeEol(`      pieceEl.style.setProperty('--bump-x', \`\${bumpX}px\`);
      pieceEl.style.setProperty('--bump-y', \`\${bumpY}px\`);`);

const newBump = normalizeEol(`      if (pieceEl.style && typeof pieceEl.style.setProperty === 'function') {
        pieceEl.style.setProperty('--bump-x', \`\${bumpX}px\`);
        pieceEl.style.setProperty('--bump-y', \`\${bumpY}px\`);
      }`);

if (!content.includes(oldBump)) {
  console.error("Could not find oldBump!");
  process.exit(1);
}
content = content.replace(oldBump, newBump);
console.log("1. bumpPiece style.setProperty guarded.");

// 2. Frantumare la Pietra immunity against commanders and units
const oldFrantumare = normalizeEol(`          const isImmune = (target.name === 'Monolito di Basalto' || target.cardId === 'altar_stone' || target.name === 'Cattedrale Sbarrata' || (target.desc && target.desc.includes('non bersagliabile da Frantumare')));`);

const newFrantumare = normalizeEol(`          const isImmune = (target.type === 'commander' || target.type === 'unit' || target.name === 'Monolito di Basalto' || target.cardId === 'altar_stone' || target.name === 'Cattedrale Sbarrata' || (target.desc && target.desc.includes('non bersagliabile da Frantumare')));`);

if (!content.includes(oldFrantumare)) {
  console.error("Could not find oldFrantumare!");
  process.exit(1);
}
content = content.replace(oldFrantumare, newFrantumare);
console.log("2. Frantumare la Pietra guarded against commanders and units.");

// 3. Offerta Funebre, Offerta d'Ossa, Bastione Spezzato friendly-sacrifice check
const oldSacrifices = normalizeEol(`        } else if (name === 'Offerta Funebre' && target) {
          target.hp = 0;
          handlePieceDefeated(targetIdx, player);
          battleState[player].blood += 3;
          drawCard(player);
          addLog(\`Offerta Funebre sacrifica \${target.name}: +3 Sangue e 1 carta pescata!\`, player);
        } else if (name === "Offerta d'Ossa" && target) {
          target.hp = 0;
          handlePieceDefeated(targetIdx, player);
          battleState[player].blood += 2;
          drawCard(player); drawCard(player);
          addLog(\`Offerta d'Ossa sacrifica \${target.name}: +2 Sangue e 2 carte pescate!\`, player);
        } else if (name === 'Bastione Spezzato' && target) {
          target.hp = 0;
          handlePieceDefeated(targetIdx, player);
          drawCard(player); drawCard(player);
          addLog(\`Bastione Spezzato demolisce \${target.name}: +2 carte pescate!\`, player);`);

const newSacrifices = normalizeEol(`        } else if (name === 'Offerta Funebre' && target) {
          if (target.owner !== player || target.type === 'commander') {
            addLog(\`Offerta Funebre fallita: è possibile sacrificare solo truppe o pedine alleate (non Comandante)!\`, player);
            return;
          }
          target.hp = 0;
          handlePieceDefeated(targetIdx, player);
          battleState[player].blood += 3;
          drawCard(player);
          addLog(\`Offerta Funebre sacrifica \${target.name}: +3 Sangue e 1 carta pescata!\`, player);
        } else if (name === "Offerta d'Ossa" && target) {
          if (target.owner !== player || target.type === 'commander') {
            addLog(\`Offerta d'Ossa fallita: è possibile sacrificare solo truppe o pedine alleate (non Comandante)!\`, player);
            return;
          }
          target.hp = 0;
          handlePieceDefeated(targetIdx, player);
          battleState[player].blood += 2;
          drawCard(player); drawCard(player);
          addLog(\`Offerta d'Ossa sacrifica \${target.name}: +2 Sangue e 2 carte pescate!\`, player);
        } else if (name === 'Bastione Spezzato' && target) {
          if (target.owner !== player || target.type === 'commander') {
            addLog(\`Bastione Spezzato fallito: è possibile demolire solo strutture, muri o altari alleati!\`, player);
            return;
          }
          target.hp = 0;
          handlePieceDefeated(targetIdx, player);
          drawCard(player); drawCard(player);
          addLog(\`Bastione Spezzato demolisce \${target.name}: +2 carte pescate!\`, player);`);

if (!content.includes(oldSacrifices)) {
  console.error("Could not find oldSacrifices!");
  process.exit(1);
}
content = content.replace(oldSacrifices, newSacrifices);
console.log("3. Offerta Funebre, Offerta d'Ossa, Bastione Spezzato friendly sacrifice guarded.");

// 4. Eruzione di Scorie Rapida, Fusione d'Emergenza, Riciclo Metalli friendly-sacrifice check
const oldForgeSacrifices = normalizeEol(`        } else if (name === 'Eruzione di Scorie Rapida' && target) {
          target.hp = 0;
          handlePieceDefeated(targetIdx, player);
          getAdjs(targetIdx).forEach(adj => {
            const p = battleState.grid[adj];
            if (p && p.owner === opp) {
              p.hp -= 4;
              addLog(\`Eruzione di Scorie devasta \${p.name} (-4 PV)!\`, 'sys');
              if (p.hp <= 0) handlePieceDefeated(adj, player);
            }
          });
        } else if ((name === "Fusione d'Emergenza" || name === 'Fusione di Emergenza') && target) {
          target.hp = 0;
          handlePieceDefeated(targetIdx, player);
          drawCard(player); drawCard(player);
          getAdjs(targetIdx).forEach(adj => {
            const p = battleState.grid[adj];
            if (p) {
              p.hp -= 2;
              if (p.hp <= 0) handlePieceDefeated(adj, player);
            }
          });
          addLog(\`Fusione d'Emergenza fonde \${target.name} (+2 carte pescate, 2 danni attorno)!\`, player);
        } else if ((name === 'Riciclo Metalli' || name === 'Riciclo Istantaneo') && target) {
          target.hp = 0;
          handlePieceDefeated(targetIdx, player);
          battleState[player].mana += 2;
          addLog(\`Riciclo Metalli demolisce \${target.name} (+2 Mana immediati)!\`, player);`);

const newForgeSacrifices = normalizeEol(`        } else if (name === 'Eruzione di Scorie Rapida' && target) {
          if (target.owner !== player || target.type === 'commander') {
            addLog(\`Eruzione di Scorie Rapida fallita: richiede il sacrificio di un Altare o struttura alleata!\`, player);
            return;
          }
          target.hp = 0;
          handlePieceDefeated(targetIdx, player);
          getAdjs(targetIdx).forEach(adj => {
            const p = battleState.grid[adj];
            if (p && p.owner === opp) {
              p.hp -= 4;
              addLog(\`Eruzione di Scorie devasta \${p.name} (-4 PV)!\`, 'sys');
              if (p.hp <= 0) handlePieceDefeated(adj, player);
            }
          });
        } else if ((name === "Fusione d'Emergenza" || name === 'Fusione di Emergenza') && target) {
          if (target.owner !== player || target.type === 'commander') {
            addLog(\`Fusione d'Emergenza fallita: richiede il sacrificio di un costrutto o struttura alleata!\`, player);
            return;
          }
          target.hp = 0;
          handlePieceDefeated(targetIdx, player);
          drawCard(player); drawCard(player);
          getAdjs(targetIdx).forEach(adj => {
            const p = battleState.grid[adj];
            if (p) {
              p.hp -= 2;
              if (p.hp <= 0) handlePieceDefeated(adj, player);
            }
          });
          addLog(\`Fusione d'Emergenza fonde \${target.name} (+2 carte pescate, 2 danni attorno)!\`, player);
        } else if ((name === 'Riciclo Metalli' || name === 'Riciclo Istantaneo') && target) {
          if (target.owner !== player || target.type === 'commander') {
            addLog(\`Riciclo Metalli fallito: richiede la demolizione di un muro, struttura o altare alleato!\`, player);
            return;
          }
          target.hp = 0;
          handlePieceDefeated(targetIdx, player);
          battleState[player].mana += 2;
          addLog(\`Riciclo Metalli demolisce \${target.name} (+2 Mana immediati)!\`, player);`);

if (!content.includes(oldForgeSacrifices)) {
  console.error("Could not find oldForgeSacrifices!");
  process.exit(1);
}
content = content.replace(oldForgeSacrifices, newForgeSacrifices);
console.log("4. Forge sacrifice spells guarded.");

fs.writeFileSync('index.html', content, 'utf8');
fs.writeFileSync('crownfall.html', content, 'utf8');
console.log("Updated index.html and crownfall.html successfully.");
