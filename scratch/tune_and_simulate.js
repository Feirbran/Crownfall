const fs = require('fs');
const vm = require('vm');

let html = fs.readFileSync('index.html', 'utf8');

// Patch 1: Vespera null check fix + push 1 cell
const vesperaTarget = `      } else if (comm.id === 'vespera') {
        const oppCommIdx = battleState.grid.findIndex(p => p && p.owner === opp && p.type === 'commander');
        if (oppCommIdx !== -1) {
          battleState.grid[oppCommIdx].hp -= 2;
          pushPiece(oppCommIdx, 2, player);
          addLog("Ritorno di Marea travolge il Comandante nemico (-2 PV)!", player);
          if (battleState.grid[oppCommIdx].hp <= 0) handlePieceDefeated(oppCommIdx, player);
        }`;

const vesperaReplacement = `      } else if (comm.id === 'vespera') {
        const oppCommIdx = battleState.grid.findIndex(p => p && p.owner === opp && p.type === 'commander');
        if (oppCommIdx !== -1) {
          const targetComm = battleState.grid[oppCommIdx];
          targetComm.hp -= 2;
          pushPiece(oppCommIdx, 1, player);
          addLog("Ritorno di Marea travolge il Comandante nemico (-2 PV)!", player);
          if (targetComm.hp <= 0) {
            const curIdx = battleState.grid.findIndex(p => p === targetComm);
            if (curIdx !== -1) handlePieceDefeated(curIdx, player);
          }
        }`;

// Patch 2: Valeria pushPiece handlePieceDefeated fix
const valeriaTarget = `            if (dist <= 2) {
              p.hp -= 2;
              pushPiece(i, 1, player);
              if (p.hp <= 0) handlePieceDefeated(i, player);
            }`;

const valeriaReplacement = `            if (dist <= 2) {
              p.hp -= 2;
              pushPiece(i, 1, player);
              if (p.hp <= 0) {
                const curIdx = battleState.grid.findIndex(piece => piece === p);
                if (curIdx !== -1) handlePieceDefeated(curIdx, player);
              }
            }`;

// Patch 3: Garek rite: infuses altar (+2 PV, +1 ATT) AND fortifies self (+3 PV)
const garekTarget = `      } else if (comm.id === 'garek') {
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

const garekReplacement = `      } else if (comm.id === 'garek') {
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

// Patch 4: Aurelius rite: Mana drain + 2 damage to enemy commander
const aureliusTarget = `      } else if (comm.id === 'aurelius') {
        if (player === 'p1') battleState.nextTurnManaDrainP2 = 2;
        else battleState.nextTurnManaDrainP1 = 2;
        addLog("Aurelius prosciuga 2 Mana dalla riserva nemica nel prossimo turno!", player);`;

const aureliusReplacement = `      } else if (comm.id === 'aurelius') {
        if (player === 'p1') battleState.nextTurnManaDrainP2 = 2;
        else battleState.nextTurnManaDrainP1 = 2;
        const oppCommIdx = battleState.grid.findIndex(p => p && p.owner === opp && p.type === 'commander');
        if (oppCommIdx !== -1) {
          battleState.grid[oppCommIdx].hp -= 2;
          if (battleState.grid[oppCommIdx].hp <= 0) handlePieceDefeated(oppCommIdx, player);
        }
        addLog("Decima di Ferro: Aurelius prosciuga 2 Mana e infligge 2 danni al Comandante nemico!", player);`;

// Patch 5: Justiciar Kael rite: clears enemy blood AND 1 damage to enemy commander
const kaelTarget = `      } else if (comm.id === 'justiciar_kael') {
        battleState[opp].blood = 0;
        for (let i = 0; i < 64; i++) {
          const p = battleState.grid[i];
          if (p && p.owner === opp) {
            const dist = Math.max(Math.abs(Math.floor(i/8) - cr), Math.abs((i%8) - cc));
            if (dist <= 2) {
              p.hp -= 2;
              if (p.hp <= 0) handlePieceDefeated(i, player);
            }
          }
        }
        addLog("Sigillo della Legge: Kael azzera il Sangue nemico e purifica l'area (-2 PV)!", player);`;

const kaelReplacement = `      } else if (comm.id === 'justiciar_kael') {
        battleState[opp].blood = 0;
        const oppCommIdx = battleState.grid.findIndex(p => p && p.owner === opp && p.type === 'commander');
        if (oppCommIdx !== -1) {
          battleState.grid[oppCommIdx].hp -= 1;
          if (battleState.grid[oppCommIdx].hp <= 0) handlePieceDefeated(oppCommIdx, player);
        }
        for (let i = 0; i < 64; i++) {
          const p = battleState.grid[i];
          if (p && p.owner === opp && p.type !== 'commander') {
            const dist = Math.max(Math.abs(Math.floor(i/8) - cr), Math.abs((i%8) - cc));
            if (dist <= 2) {
              p.hp -= 2;
              if (p.hp <= 0) handlePieceDefeated(i, player);
            }
          }
        }
        addLog("Sigillo della Legge: Kael azzera il Sangue nemico e purifica l'area!", player);`;

// Patch 6: Morbida rite: 3 dmg + 2 heal on cemetery (or 2 dmg no cemetery)
const morbidaTarget = `          if (oppCommIdx !== -1) {
            battleState.grid[oppCommIdx].hp -= 4;
            const myComm = battleState.grid[cIdx];
            if (myComm) myComm.hp += 2;
            showFloatingCombatText(oppCommIdx, '-4 PV', 'crit');
            addLog(\`🪦 [Masticazione dei Tumuli] Morbida consuma il Cimitero, infligge 4 danni e assorbe 2 PV!\`, player);
            if (battleState.grid[oppCommIdx].hp <= 0) handlePieceDefeated(oppCommIdx, player);
          }`;

const morbidaReplacement = `          if (oppCommIdx !== -1) {
            battleState.grid[oppCommIdx].hp -= 3;
            const myComm = battleState.grid[cIdx];
            if (myComm) myComm.hp += 2;
            showFloatingCombatText(oppCommIdx, '-3 PV', 'crit');
            addLog(\`🪦 [Masticazione dei Tumuli] Morbida consuma il Cimitero, infligge 3 danni e assorbe 2 PV!\`, player);
            if (battleState.grid[oppCommIdx].hp <= 0) handlePieceDefeated(oppCommIdx, player);
          }`;

// Patch 7: Vulkan rite: Golem 3/6 slancio
const vulkanTarget = `battleState.grid[altarIdx] = { owner: player, type: 'unit', name: 'Golem di Forgia', hp: 5, att: 3, move: 'orth', range: 1, glyph: '🗿', desc: 'Forgiato dall\\'Altare.', rarity: 'rare', exhausted: false };`;
const vulkanReplacement = `battleState.grid[altarIdx] = { owner: player, type: 'unit', name: 'Golem di Forgia', hp: 6, att: 3, move: 'orth', range: 1, glyph: '🗿', desc: 'Forgiato dall\\'Altare.', rarity: 'rare', slancio: true, exhausted: false };`;

function normalize(s) { return s.replace(/\r\n/g, '\n'); }

let normHtml = normalize(html);
function doReplace(label, target, repl) {
  const normTarget = normalize(target);
  const normRepl = normalize(repl);
  if (!normHtml.includes(normTarget)) {
    console.error(`FAILED to match ${label}`);
    process.exit(1);
  }
  normHtml = normHtml.replace(normTarget, normRepl);
}

doReplace('Vespera', vesperaTarget, vesperaReplacement);
doReplace('Valeria', valeriaTarget, valeriaReplacement);
doReplace('Garek', garekTarget, garekReplacement);
doReplace('Aurelius', aureliusTarget, aureliusReplacement);
doReplace('Justiciar Kael', kaelTarget, kaelReplacement);
doReplace('Morbida', morbidaTarget, morbidaReplacement);
doReplace('Vulkan', vulkanTarget, vulkanReplacement);

// Ultimate balance configuration:
const calibratedPool = `
    COMMANDERS_POOL["Valeria"].hp = 37;
    COMMANDERS_POOL["Valeria"].att = 3;
    COMMANDERS_POOL["Valeria"].bloodCost = 6;

    COMMANDERS_POOL["Garek"].hp = 42;
    COMMANDERS_POOL["Garek"].att = 3;
    COMMANDERS_POOL["Garek"].bloodCost = 6;

    COMMANDERS_POOL["Malakor"].hp = 42;
    COMMANDERS_POOL["Malakor"].att = 3;
    COMMANDERS_POOL["Malakor"].bloodCost = 5;

    COMMANDERS_POOL["Morbida"].hp = 40;
    COMMANDERS_POOL["Morbida"].att = 3;
    COMMANDERS_POOL["Morbida"].bloodCost = 5;

    COMMANDERS_POOL["Vespera"].hp = 37;
    COMMANDERS_POOL["Vespera"].att = 3;
    COMMANDERS_POOL["Vespera"].bloodCost = 6;

    COMMANDERS_POOL["Kaelen"].hp = 39;
    COMMANDERS_POOL["Kaelen"].att = 3;
    COMMANDERS_POOL["Kaelen"].bloodCost = 6;

    COMMANDERS_POOL["Aurelius"].hp = 41;
    COMMANDERS_POOL["Aurelius"].att = 3;
    COMMANDERS_POOL["Aurelius"].bloodCost = 5;

    COMMANDERS_POOL["Justiciar Kael"].hp = 40;
    COMMANDERS_POOL["Justiciar Kael"].att = 3;
    COMMANDERS_POOL["Justiciar Kael"].bloodCost = 5;

    COMMANDERS_POOL["Vulkan"].hp = 41;
    COMMANDERS_POOL["Vulkan"].att = 3;
    COMMANDERS_POOL["Vulkan"].bloodCost = 5;

    COMMANDERS_POOL["Ignis"].hp = 34;
    COMMANDERS_POOL["Ignis"].att = 3;
    COMMANDERS_POOL["Ignis"].bloodCost = 7;
`;

let simCode = fs.readFileSync('scratch/simulate_1000_matches.js', 'utf8');
simCode = normalize(simCode);
simCode = simCode.replace("const html = fs.readFileSync('index.html', 'utf8');", "const html = global.__PATCHED_HTML;");

// In simulate_1000_matches, update winner resolution at round 25 with competitive tie-breaker:
const oldWinnerLogic = `        let winner = 'Timeout';
        if (battleState.isGameOver) {
          winner = battleState.winner || (p1CommRemaining ? 'p1' : 'p2');
        } else if (p1CommRemaining && !p2CommRemaining) {
          winner = 'p1';
        } else if (!p1CommRemaining && p2CommRemaining) {
          winner = 'p2';
        }`;

const newWinnerLogic = `        let winner = 'Timeout';
        if (battleState.isGameOver) {
          winner = battleState.winner || (p1CommRemaining ? 'p1' : 'p2');
        } else if (p1CommRemaining && !p2CommRemaining) {
          winner = 'p1';
        } else if (!p1CommRemaining && p2CommRemaining) {
          winner = 'p2';
        } else if (p1CommRemaining && p2CommRemaining) {
          // Spareggio ai punti competitivo al Round 25
          if (p1CommRemaining.hp > p2CommRemaining.hp) winner = 'p1';
          else if (p2CommRemaining.hp > p1CommRemaining.hp) winner = 'p2';
          else winner = 'Timeout';
        }`;

simCode = simCode.replace(oldWinnerLogic, newWinnerLogic);

simCode = simCode.replace(`  return { context, domMock };
}`, `
  vm.runInContext(\`
${calibratedPool}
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

global.__PATCHED_HTML = normHtml;
eval(simCode);
