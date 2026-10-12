const fs = require('fs');

let content = fs.readFileSync('index.html', 'utf8');
const isCrlf = content.includes('\r\n');
const eol = isCrlf ? '\r\n' : '\n';

function normalizeEol(str) {
  return str.replace(/\r\n/g, '\n').replace(/\n/g, eol);
}

// 1. PUSH & CLEAVE IN EXECUTEATTACKACTION
const oldPushBlock = normalizeEol(`      if (att.cardId === 'colossus' || att.name === 'Colosso di Basalto') {
        pushPiece(to, 1, att.owner);
      }`);

const newPushAndCleaveBlock = normalizeEol(`      // Spinta / Knockback all'attacco (Lottatore da Trincea, Martellatore, Golia d'Ossidiana, Colosso)
      const hasPushAbility = att.cardId === 'colossus' || 
                             att.name === 'Colosso di Basalto' || 
                             att.name === 'Lottatore da Trincea' || 
                             att.name === 'Lottatore delle Fosse' || 
                             att.name === 'Martellatore Meccanico' || 
                             att.name === 'Martellatore Pesante' || 
                             att.name === "Golia d'Ossidiana" || 
                             att.name === 'Juggernaut di Rifiuti' || 
                             att.name === 'Colosso delle Rovine' ||
                             attDesc.includes('spinge indietro') || 
                             attDesc.includes('respinge indietro') || 
                             attDesc.includes('spinge il pezzo') ||
                             attDesc.includes('spazza via: spinge');

      if (hasPushAbility && def.hp > 0) {
        const pushDist = (att.name === 'Martellatore Pesante' || att.name === 'Colosso delle Rovine' || attDesc.includes('spinge di 2 caselle')) ? 2 : 1;
        pushPiece(to, pushDist, att.owner);
      }

      // Spazza / Cleave ad area (Guerriero con Spadone, Behemoth di Roccia, Gigante delle Rocce)
      const hasCleaveAbility = att.name === 'Guerriero con Spadone' || 
                               att.name === 'Behemoth di Roccia' || 
                               att.name === 'Gigante delle Rocce' || 
                               attDesc.includes('spazza:') || 
                               attDesc.includes('danneggia anche le 2 caselle ai fianchi') ||
                               attDesc.includes('danneggia anche le caselle adiacenti');

      if (hasCleaveAbility) {
        const fromR = Math.floor(from / 8), fromC = from % 8;
        const toR = Math.floor(to / 8), toC = to % 8;
        const dr = toR - fromR, dc = toC - fromC;
        const flankCells = [];

        if (att.name === 'Behemoth di Roccia' || attDesc.includes('caselle adiacenti al bersaglio')) {
          getAdjs(to).forEach(adj => { if (adj !== from) flankCells.push(adj); });
        } else {
          // Fianchi ortogonali rispetto alla linea d'attacco
          if (dr !== 0 && dc === 0) { // attacco verticale -> fianchi orizzontali
            if (toC - 1 >= 0) flankCells.push(toR * 8 + (toC - 1));
            if (toC + 1 < 8) flankCells.push(toR * 8 + (toC + 1));
          } else if (dc !== 0 && dr === 0) { // attacco orizzontale -> fianchi verticali
            if (toR - 1 >= 0) flankCells.push((toR - 1) * 8 + toC);
            if (toR + 1 < 8) flankCells.push((toR + 1) * 8 + toC);
          } else {
            getAdjs(to).forEach(adj => { if (adj !== from) flankCells.push(adj); });
          }
        }

        flankCells.forEach(fIdx => {
          const fPiece = battleState.grid[fIdx];
          if (fPiece && fPiece.owner !== player) {
            const cleaveDmg = Math.max(1, Math.min(2, att.att));
            fPiece.hp -= cleaveDmg;
            addLog(\`⚔️ [Spazza] \${att.name} travolge il fianco colpendo \${fPiece.name} (-\${cleaveDmg} PV)! [PV residui: \${fPiece.hp}]\`, player);
            showFloatingCombatText(fIdx, \`⚔️ -\${cleaveDmg} PV\`, 'crit');
            showAttackSlashFx(fIdx, false);
            if (fPiece.hp <= 0) handlePieceDefeated(fIdx, player);
          }
        });
      }`);

if (!content.includes(oldPushBlock)) {
  console.error("Could not find oldPushBlock!");
  process.exit(1);
}
content = content.replace(oldPushBlock, newPushAndCleaveBlock);
console.log("1. Push and Cleave patched successfully!");

// 2. ON-DEATH TOXIC / POISON PUDDLE IN HANDLEPIECEDEFEATED
const oldDeathHook = normalizeEol(`      // MORBIDA AURA: I caduti alleati generano Cimiteri Spettrali sulla scacchiera!`);

const newDeathHook = normalizeEol(`      // POZZA TOSSICA / VELENO ALLA MORTE (Alchimista Dissidente, Larvone Infetto)
      if (name === 'Alchimista Dissidente' || name === 'Larvone Infetto' || desc.includes('avvelena la propria casella') || desc.includes('avvelena la casella')) {
        battleState.terrains = battleState.terrains || {};
        battleState.terrains[idx] = {
          type: 'magma',
          owner: pOwner,
          name: 'Pozza Tossica',
          duration: 2,
          desc: 'Pozza tossica: infligge 1 danno da veleno alle unità nemiche che vi transitano o vi stazionano a inizio turno.'
        };
        addLog(\`🧪 [Pozza Tossica] La morte di \${name} avvelena la casella \${idx} per 2 turni!\`, pOwner);
        showFloatingCombatText(idx, '🧪 POZZA TOSSICA', 'crit');
      }

      // MORBIDA AURA: I caduti alleati generano Cimiteri Spettrali sulla scacchiera!`);

if (!content.includes(oldDeathHook)) {
  console.error("Could not find oldDeathHook!");
  process.exit(1);
}
content = content.replace(oldDeathHook, newDeathHook);
console.log("2. On-death toxic puddle patched successfully!");

// 3. COMMANDER HEAL CAP DYNAMIC TO MAX HP
content = content.replace(
  normalizeEol(`battleState[player].hp = Math.min(20, battleState[player].hp + 4);`),
  normalizeEol(`const pMaxHp = (battleState[player]?.commander?.hp) || 20;\n        battleState[player].hp = Math.min(pMaxHp, battleState[player].hp + 4);`)
);
content = content.replace(
  normalizeEol(`battleState[player].hp = Math.min(20, battleState[player].hp + 3);`),
  normalizeEol(`const pMaxHp3 = (battleState[player]?.commander?.hp) || 20;\n        battleState[player].hp = Math.min(pMaxHp3, battleState[player].hp + 3);`)
);
content = content.replace(
  normalizeEol(`battleState[player].hp = Math.min(20, battleState[player].hp + healAmt);`),
  normalizeEol(`const pMaxHpAmt = (battleState[player]?.commander?.hp) || 20;\n        battleState[player].hp = Math.min(pMaxHpAmt, battleState[player].hp + healAmt);`)
);
content = content.replace(
  normalizeEol(`battleState[pOwner].hp = Math.min(20, battleState[pOwner].hp + 3);`),
  normalizeEol(`const pOwnerMax = (battleState[pOwner]?.commander?.hp) || 20;\n        battleState[pOwner].hp = Math.min(pOwnerMax, battleState[pOwner].hp + 3);`)
);
console.log("3. Dynamic Commander Heal Cap patched successfully!");

fs.writeFileSync('index.html', content, 'utf8');
fs.writeFileSync('crownfall.html', content, 'utf8');
console.log("Successfully synchronized index.html and crownfall.html!");
