const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

const oldGarekRite = `      } else if (comm.id === 'garek') {
        const altars = [];
        for (let i = 0; i < 64; i++) {
          const p = battleState.grid[i];
          if (p && p.owner === player && p.type === 'altar') altars.push(i);
        }
        if (altars.length > 0) {
          const altar = altars[0];
          battleState.grid[altar].hp += 4;
          battleState.grid[altar].att = (battleState.grid[altar].att || 0) + 2;
          addLog("Garek infonde l'Altare alleato: +2 ATT e +4 PV!", player);
        }
        const myComm = battleState.grid[cIdx];
        if (myComm) {
          myComm.hp += 3;
          addLog("Garek fortifica il proprio bastione (+3 PV)!", player);
        }`;

const oldVesperaRite = `      } else if (comm.id === 'vespera') {
        const oppCommIdx = battleState.grid.findIndex(p => p && p.owner === opp && p.type === 'commander');
        if (oppCommIdx !== -1) {
          battleState.grid[oppCommIdx].hp -= 2;
          pushPiece(oppCommIdx, 2, player);
          addLog("Ritorno di Marea travolge il Comandante nemico (-2 PV)!", player);
          if (battleState.grid[oppCommIdx].hp <= 0) handlePieceDefeated(oppCommIdx, player);
        }`;

const oldAureliusRite = `      } else if (comm.id === 'aurelius') {
        if (player === 'p1') battleState.nextTurnManaDrainP2 = 2;
        else battleState.nextTurnManaDrainP1 = 2;
        addLog("Aurelius prosciuga 2 Mana dalla riserva nemica nel prossimo turno!", player);`;

const oldMorbidaRite = `          if (oppCommIdx !== -1) {
            battleState.grid[oppCommIdx].hp -= 4;
            const myComm = battleState.grid[cIdx];
            if (myComm) myComm.hp += 2;
            showFloatingCombatText(oppCommIdx, '-4 PV', 'crit');
            addLog(\`🪦 [Masticazione dei Tumuli] Morbida consuma il Cimitero, infligge 4 danni e assorbe 2 PV!\`, player);
            if (battleState.grid[oppCommIdx].hp <= 0) handlePieceDefeated(oppCommIdx, player);
          }`;

const oldVulkanRite = `battleState.grid[altarIdx] = { owner: player, type: 'unit', name: 'Golem di Forgia', hp: 5, att: 3, move: 'orth', range: 1, glyph: '🗿', desc: 'Forgiato dall\\'Altare.', rarity: 'rare', exhausted: false };`;

console.log('garek matches:', html.includes(oldGarekRite));
console.log('vespera matches:', html.includes(oldVesperaRite));
console.log('aurelius matches:', html.includes(oldAureliusRite));
console.log('morbida matches:', html.includes(oldMorbidaRite));
console.log('vulkan matches:', html.includes(oldVulkanRite));
