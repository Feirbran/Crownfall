const fs = require('fs');
const vm = require('vm');

let html = fs.readFileSync('index.html', 'utf8');

// 1. Garek rite: infuses allied altar (+4 PV, +2 ATT) or fortifies himself if no altar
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

const newGarekRite = `      } else if (comm.id === 'garek') {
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
        } else {
          const myComm = battleState.grid[cIdx];
          if (myComm) {
            myComm.hp += 3;
            addLog("Garek fortifica il proprio bastione (+3 PV)!", player);
          }
        }`;

// 2. Vespera rite: safe reference without null error after push
const oldVesperaRite = `      } else if (comm.id === 'vespera') {
        const oppCommIdx = battleState.grid.findIndex(p => p && p.owner === opp && p.type === 'commander');
        if (oppCommIdx !== -1) {
          battleState.grid[oppCommIdx].hp -= 2;
          pushPiece(oppCommIdx, 2, player);
          addLog("Ritorno di Marea travolge il Comandante nemico (-2 PV)!", player);
          if (battleState.grid[oppCommIdx].hp <= 0) handlePieceDefeated(oppCommIdx, player);
        }`;

const newVesperaRite = `      } else if (comm.id === 'vespera') {
        const oppCommIdx = battleState.grid.findIndex(p => p && p.owner === opp && p.type === 'commander');
        if (oppCommIdx !== -1) {
          const targetComm = battleState.grid[oppCommIdx];
          targetComm.hp -= 2;
          pushPiece(oppCommIdx, 2, player);
          addLog("Ritorno di Marea travolge il Comandante nemico (-2 PV)!", player);
          if (targetComm.hp <= 0) {
            const curIdx = battleState.grid.findIndex(p => p === targetComm);
            if (curIdx !== -1) handlePieceDefeated(curIdx, player);
          }
        }`;

// 3. Aurelius rite: Mana drain + 2 damage to enemy commander
const oldAureliusRite = `      } else if (comm.id === 'aurelius') {
        if (player === 'p1') battleState.nextTurnManaDrainP2 = 2;
        else battleState.nextTurnManaDrainP1 = 2;
        addLog("Aurelius prosciuga 2 Mana dalla riserva nemica nel prossimo turno!", player);`;

const newAureliusRite = `      } else if (comm.id === 'aurelius') {
        if (player === 'p1') battleState.nextTurnManaDrainP2 = 2;
        else battleState.nextTurnManaDrainP1 = 2;
        const oppCommIdx = battleState.grid.findIndex(p => p && p.owner === opp && p.type === 'commander');
        if (oppCommIdx !== -1) {
          battleState.grid[oppCommIdx].hp -= 2;
          if (battleState.grid[oppCommIdx].hp <= 0) handlePieceDefeated(oppCommIdx, player);
        }
        addLog("Decima di Ferro: Aurelius prosciuga 2 Mana e infligge 2 danni al Comandante nemico!", player);`;

// 4. Morbida rite: 3 damage and +1 heal (balanced)
const oldMorbidaRite = `          if (oppCommIdx !== -1) {
            battleState.grid[oppCommIdx].hp -= 4;
            const myComm = battleState.grid[cIdx];
            if (myComm) myComm.hp += 2;
            showFloatingCombatText(oppCommIdx, '-4 PV', 'crit');
            addLog(\`🪦 [Masticazione dei Tumuli] Morbida consuma il Cimitero, infligge 4 danni e assorbe 2 PV!\`, player);
            if (battleState.grid[oppCommIdx].hp <= 0) handlePieceDefeated(oppCommIdx, player);
          }`;

const newMorbidaRite = `          if (oppCommIdx !== -1) {
            battleState.grid[oppCommIdx].hp -= 3;
            const myComm = battleState.grid[cIdx];
            if (myComm) myComm.hp += 1;
            showFloatingCombatText(oppCommIdx, '-3 PV', 'crit');
            addLog(\`🪦 [Masticazione dei Tumuli] Morbida consuma il Cimitero, infligge 3 danni e assorbe 1 PV!\`, player);
            if (battleState.grid[oppCommIdx].hp <= 0) handlePieceDefeated(oppCommIdx, player);
          }`;

// 5. Vulkan rite: Golem 3/6
const oldVulkanRite = `battleState.grid[altarIdx] = { owner: player, type: 'unit', name: 'Golem di Forgia', hp: 5, att: 3, move: 'orth', range: 1, glyph: '🗿', desc: 'Forgiato dall\\'Altare.', rarity: 'rare', exhausted: false };`;
const newVulkanRite = `battleState.grid[altarIdx] = { owner: player, type: 'unit', name: 'Golem di Forgia', hp: 6, att: 3, move: 'orth', range: 1, glyph: '🗿', desc: 'Forgiato dall\\'Altare.', rarity: 'rare', exhausted: false };`;

html = html.replace(oldGarekRite, newGarekRite);
html = html.replace(oldVesperaRite, newVesperaRite);
html = html.replace(oldAureliusRite, newAureliusRite);
html = html.replace(oldMorbidaRite, newMorbidaRite);
html = html.replace(oldVulkanRite, newVulkanRite);

let simCode = fs.readFileSync('scratch/simulate_1000_matches.js', 'utf8');
simCode = simCode.replace("const html = fs.readFileSync('index.html', 'utf8');", "const html = global.__PATCHED_HTML;");

simCode = simCode.replace(`  return { context, domMock };
}`, `
  vm.runInContext(\`
    COMMANDERS_POOL["Valeria"].hp = 37;
    COMMANDERS_POOL["Valeria"].att = 3;
    COMMANDERS_POOL["Valeria"].bloodCost = 6;

    COMMANDERS_POOL["Garek"].hp = 43;
    COMMANDERS_POOL["Garek"].att = 3;
    COMMANDERS_POOL["Garek"].bloodCost = 6;

    COMMANDERS_POOL["Malakor"].hp = 41;
    COMMANDERS_POOL["Malakor"].att = 3;
    COMMANDERS_POOL["Malakor"].bloodCost = 5;

    COMMANDERS_POOL["Morbida"].hp = 39;
    COMMANDERS_POOL["Morbida"].att = 3;
    COMMANDERS_POOL["Morbida"].bloodCost = 5;

    COMMANDERS_POOL["Vespera"].hp = 36;
    COMMANDERS_POOL["Vespera"].att = 3;
    COMMANDERS_POOL["Vespera"].bloodCost = 6;

    COMMANDERS_POOL["Kaelen"].hp = 38;
    COMMANDERS_POOL["Kaelen"].att = 3;
    COMMANDERS_POOL["Kaelen"].bloodCost = 6;

    COMMANDERS_POOL["Aurelius"].hp = 42;
    COMMANDERS_POOL["Aurelius"].att = 3;
    COMMANDERS_POOL["Aurelius"].bloodCost = 5;

    COMMANDERS_POOL["Justiciar Kael"].hp = 41;
    COMMANDERS_POOL["Justiciar Kael"].att = 3;
    COMMANDERS_POOL["Justiciar Kael"].bloodCost = 5;

    COMMANDERS_POOL["Vulkan"].hp = 41;
    COMMANDERS_POOL["Vulkan"].att = 3;
    COMMANDERS_POOL["Vulkan"].bloodCost = 5;

    COMMANDERS_POOL["Ignis"].hp = 33;
    COMMANDERS_POOL["Ignis"].att = 3;
    COMMANDERS_POOL["Ignis"].bloodCost = 7;

    Object.entries(COMMANDERS_POOL).forEach(([key, raw]) => {
      const id = key.toLowerCase().replace(/\\\\s+/g, '_');
      COMMANDERS[id].hp = raw.hp;
      COMMANDERS[id].att = raw.att;
      COMMANDERS[id].riteCost = raw.bloodCost;
      COMMANDERS[id].bloodCost = raw.bloodCost;
    });
  \`, context);

  return { context, domMock };
}`);

global.__PATCHED_HTML = html;

eval(simCode);
