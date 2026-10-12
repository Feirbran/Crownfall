const fs = require('fs');
const vm = require('vm');

let html = fs.readFileSync('index.html', 'utf8');
let simCode = fs.readFileSync('scratch/simulate_1000_matches.js', 'utf8');

const tunedScript = `
  COMMANDERS_POOL["Valeria"].hp = 37;
  COMMANDERS_POOL["Valeria"].att = 3;
  COMMANDERS_POOL["Valeria"].bloodCost = 6;

  COMMANDERS_POOL["Garek"].hp = 41;
  COMMANDERS_POOL["Garek"].att = 3;
  COMMANDERS_POOL["Garek"].bloodCost = 6;

  COMMANDERS_POOL["Malakor"].hp = 43;
  COMMANDERS_POOL["Malakor"].att = 3;
  COMMANDERS_POOL["Malakor"].bloodCost = 5;

  COMMANDERS_POOL["Morbida"].hp = 40;
  COMMANDERS_POOL["Morbida"].att = 3;
  COMMANDERS_POOL["Morbida"].bloodCost = 5;

  COMMANDERS_POOL["Vespera"].hp = 39;
  COMMANDERS_POOL["Vespera"].att = 3;
  COMMANDERS_POOL["Vespera"].bloodCost = 6;

  COMMANDERS_POOL["Kaelen"].hp = 38;
  COMMANDERS_POOL["Kaelen"].att = 3;
  COMMANDERS_POOL["Kaelen"].bloodCost = 6;

  COMMANDERS_POOL["Aurelius"].hp = 42;
  COMMANDERS_POOL["Aurelius"].att = 3;
  COMMANDERS_POOL["Aurelius"].bloodCost = 5;

  COMMANDERS_POOL["Justiciar Kael"].hp = 42;
  COMMANDERS_POOL["Justiciar Kael"].att = 3;
  COMMANDERS_POOL["Justiciar Kael"].bloodCost = 5;

  COMMANDERS_POOL["Vulkan"].hp = 42;
  COMMANDERS_POOL["Vulkan"].att = 3;
  COMMANDERS_POOL["Vulkan"].bloodCost = 5;

  COMMANDERS_POOL["Ignis"].hp = 38;
  COMMANDERS_POOL["Ignis"].att = 3;
  COMMANDERS_POOL["Ignis"].bloodCost = 6;

  Object.entries(COMMANDERS_POOL).forEach(([key, raw]) => {
    const id = key.toLowerCase().replace(/\\s+/g, '_');
    if (COMMANDERS[id]) {
      COMMANDERS[id].hp = raw.hp;
      COMMANDERS[id].att = raw.att;
      COMMANDERS[id].riteCost = raw.bloodCost;
      COMMANDERS[id].bloodCost = raw.bloodCost;
    }
  });
`;

// 1. Garek rite: infuses altar +2 PV, +1 ATT AND fortifies self +2 PV
const oldGarek = `      } else if (comm.id === 'garek') {
        const altars = [];
        for (let i = 0; i < 64; i++) {
          const p = battleState.grid[i];
          if (p && p.owner === player && p.type === 'altar') altars.push(i);
        }
        if (altars.length > 0) {
          const altar = altars[0];
          battleState.grid[altar].hp += 2;
          battleState.grid[altar].att = (battleState.grid[altar].att || 0) + 1;
          addLog("Garek infonde l'Altare alleato: +1 ATT e +2 PV!", player);
        }
        const myComm = battleState.grid[cIdx];
        if (myComm) {
          myComm.hp += 3;
          addLog("Garek fortifica il proprio bastione (+3 PV)!", player);
        }`;

const tunedGarek = `      } else if (comm.id === 'garek') {
        const altars = [];
        for (let i = 0; i < 64; i++) {
          const p = battleState.grid[i];
          if (p && p.owner === player && p.type === 'altar') altars.push(i);
        }
        if (altars.length > 0) {
          const altar = altars[0];
          battleState.grid[altar].hp += 2;
          battleState.grid[altar].att = (battleState.grid[altar].att || 0) + 1;
          addLog("Garek infonde l'Altare alleato: +1 ATT e +2 PV!", player);
        }
        const myComm = battleState.grid[cIdx];
        if (myComm) {
          myComm.hp += 2;
          addLog("Garek fortifica il proprio bastione (+2 PV)!", player);
        }`;

// 2. Ignis rite: 3 area damage
const oldIgnis = `      } else if (comm.id === 'ignis') {
        for (let i = 0; i < 64; i++) {
          const p = battleState.grid[i];
          if (p && p.type === 'altar') {
            getAdjs(i).forEach(adj => {
              const target = battleState.grid[adj];
              if (target && target.owner === opp) {
                target.hp -= 2;
                addLog(\`Forgia Vivente colpisce \${target.name} (-2 PV)\`, 'sys');
                if (target.hp <= 0) handlePieceDefeated(adj, player);
              }
            });
          }
        }`;

const tunedIgnis = `      } else if (comm.id === 'ignis') {
        for (let i = 0; i < 64; i++) {
          const p = battleState.grid[i];
          if (p && p.type === 'altar') {
            getAdjs(i).forEach(adj => {
              const target = battleState.grid[adj];
              if (target && target.owner === opp) {
                target.hp -= 3;
                addLog(\`Forgia Vivente colpisce \${target.name} (-3 PV)\`, 'sys');
                if (target.hp <= 0) handlePieceDefeated(adj, player);
              }
            });
          }
        }`;

// 3. Justiciar Kael rite: deals 2 damage to enemy commander (instead of 1)
const oldKael = `      } else if (comm.id === 'justiciar_kael') {
        battleState[opp].blood = 0;
        const oppCommIdx = battleState.grid.findIndex(p => p && p.owner === opp && p.type === 'commander');
        if (oppCommIdx !== -1) {
          battleState.grid[oppCommIdx].hp -= 1;
          if (battleState.grid[oppCommIdx].hp <= 0) handlePieceDefeated(oppCommIdx, player);
        }`;

const tunedKael = `      } else if (comm.id === 'justiciar_kael') {
        battleState[opp].blood = 0;
        const oppCommIdx = battleState.grid.findIndex(p => p && p.owner === opp && p.type === 'commander');
        if (oppCommIdx !== -1) {
          battleState.grid[oppCommIdx].hp -= 2;
          if (battleState.grid[oppCommIdx].hp <= 0) handlePieceDefeated(oppCommIdx, player);
        }`;

// 4. Morbida rite: heals 1 PV instead of 2
const oldMorbida = `            battleState.grid[oppCommIdx].hp -= 3;
            const myComm = battleState.grid[cIdx];
            if (myComm) myComm.hp += 2;
            showFloatingCombatText(oppCommIdx, '-3 PV', 'crit');
            addLog(\`🪦 [Masticazione dei Tumuli] Morbida consuma il Cimitero, infligge 3 danni e assorbe 2 PV!\`, player);`;

const tunedMorbida = `            battleState.grid[oppCommIdx].hp -= 3;
            const myComm = battleState.grid[cIdx];
            if (myComm) myComm.hp += 1;
            showFloatingCombatText(oppCommIdx, '-3 PV', 'crit');
            addLog(\`🪦 [Masticazione dei Tumuli] Morbida consuma il Cimitero, infligge 3 danni e assorbe 1 PV!\`, player);`;

html = html.replace(oldGarek, tunedGarek);
html = html.replace(oldIgnis, tunedIgnis);
html = html.replace(oldKael, tunedKael);
html = html.replace(oldMorbida, tunedMorbida);

simCode = simCode.replace("const html = fs.readFileSync('index.html', 'utf8');", "const html = global.__PATCHED_HTML;");
simCode = simCode.replace(`  return { context, domMock };
}`, `
  vm.runInContext(\`${tunedScript}\`, context);
  return { context, domMock };
}`);

global.__PATCHED_HTML = html;
eval(simCode);
