const fs = require('fs');
const vm = require('vm');

let html = fs.readFileSync('index.html', 'utf8');

// Patch rite executions in html for Garek, Vespera, Justiciar Kael, Morbida
const oldGarekRite = `      } else if (comm.id === 'garek') {
        const adjs = getAdjs(cIdx);
        const altar = adjs.find(i => battleState.grid[i] && battleState.grid[i].owner === player && battleState.grid[i].type === 'altar');
        if (altar !== undefined) {
          battleState.grid[altar].hp += 3;
          battleState.grid[altar].att += 2;
          addLog("Garek infonde l'Altare: +2 ATT e +3 PV!", player);
        } else {
          if (player === getMyRole()) showToast("Nessun Altare adiacente a Garek!");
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

const oldVesperaRite = `      } else if (comm.id === 'vespera') {
        const oppCommIdx = battleState.grid.findIndex(p => p && p.owner === opp && p.type === 'commander');
        if (oppCommIdx !== -1) pushPiece(oppCommIdx, 3, player);`;

const newVesperaRite = `      } else if (comm.id === 'vespera') {
        const oppCommIdx = battleState.grid.findIndex(p => p && p.owner === opp && p.type === 'commander');
        if (oppCommIdx !== -1) {
          battleState.grid[oppCommIdx].hp -= 2;
          pushPiece(oppCommIdx, 2, player);
          addLog("Ritorno di Marea travolge il Comandante nemico (-2 PV)!", player);
          if (battleState.grid[oppCommIdx].hp <= 0) handlePieceDefeated(oppCommIdx, player);
        }`;

const oldKaelRite = `      } else if (comm.id === 'justiciar_kael') {
        battleState[opp].blood = 0;
        addLog(\`Justiciar Kael azzera la riserva Sangue di \${opp.toUpperCase()}!\`, player);`;

const newKaelRite = `      } else if (comm.id === 'justiciar_kael') {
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

const oldMorbidaRite = `      } else if (comm.id === 'morbida') {
        battleState.terrains = battleState.terrains || {};
        const cemeteryEntries = Object.entries(battleState.terrains).filter(([k, t]) => t && t.type === 'cemetery' && t.owner === player);
        if (cemeteryEntries.length > 0) {
          const [cemIdxStr] = cemeteryEntries[0];
          const cemIdx = Number(cemIdxStr);
          delete battleState.terrains[cemIdx];
          showFloatingCombatText(cemIdx, '💀 CONSUMATO', 'crit');
          triggerScreenShake('heavy');
          playSfx('clash');
          const oppCommIdx = battleState.grid.findIndex(p => p && p.owner === opp && p.type === 'commander');
          if (oppCommIdx !== -1) {
            battleState.grid[oppCommIdx].hp -= 3;
            showFloatingCombatText(oppCommIdx, '-3 PV', 'crit');
            addLog(\`🪦 [Masticazione dei Tumuli] Morbida consuma il Cimitero su cella \${cemIdx} e infligge 3 danni diretti a \${battleState.grid[oppCommIdx].name}!\`, player);
            if (battleState.grid[oppCommIdx].hp <= 0) handlePieceDefeated(oppCommIdx, player);
          }
        } else {
          const oppCommIdx = battleState.grid.findIndex(p => p && p.owner === opp && p.type === 'commander');
          if (oppCommIdx !== -1) {
            battleState.grid[oppCommIdx].hp -= 3;
            showFloatingCombatText(oppCommIdx, '-3 PV', 'crit');
            triggerScreenShake('heavy');
            addLog("Morbida infligge 3 danni diretti al Comandante nemico!", player);
            if (battleState.grid[oppCommIdx].hp <= 0) handlePieceDefeated(oppCommIdx, player);
          }
        }`;

const newMorbidaRite = `      } else if (comm.id === 'morbida') {
        battleState.terrains = battleState.terrains || {};
        const cemeteryEntries = Object.entries(battleState.terrains).filter(([k, t]) => t && t.type === 'cemetery' && t.owner === player);
        const oppCommIdx = battleState.grid.findIndex(p => p && p.owner === opp && p.type === 'commander');
        if (cemeteryEntries.length > 0) {
          const [cemIdxStr] = cemeteryEntries[0];
          const cemIdx = Number(cemIdxStr);
          delete battleState.terrains[cemIdx];
          if (oppCommIdx !== -1) {
            battleState.grid[oppCommIdx].hp -= 3;
            const myComm = battleState.grid[cIdx];
            if (myComm) myComm.hp += 2;
            addLog("Morbida consuma il Cimitero: infligge 3 danni e assorbe 2 PV!", player);
            if (battleState.grid[oppCommIdx].hp <= 0) handlePieceDefeated(oppCommIdx, player);
          }
        } else {
          if (oppCommIdx !== -1) {
            battleState.grid[oppCommIdx].hp -= 3;
            addLog("Morbida infligge 3 danni diretti al Comandante nemico!", player);
            if (battleState.grid[oppCommIdx].hp <= 0) handlePieceDefeated(oppCommIdx, player);
          }
        }`;

html = html.replace(oldGarekRite, newGarekRite);
html = html.replace(oldVesperaRite, newVesperaRite);
html = html.replace(oldKaelRite, newKaelRite);
html = html.replace(oldMorbidaRite, newMorbidaRite);

const scriptStart = html.indexOf('<script>');
const scriptEnd = html.lastIndexOf('</script>');
const jsCode = html.substring(scriptStart + '<script>'.length, scriptEnd);

function createMockEnvironment() {
  const domMock = {
    document: {
      querySelector: () => ({
        classList: { add: () => {}, remove: () => {}, contains: () => false },
        style: { setProperty: () => {} },
        appendChild: () => {},
        innerHTML: '',
        textContent: '',
        dataset: {},
        setAttribute: () => {},
        removeAttribute: () => {},
        querySelector: () => ({ classList: { add: () => {}, remove: () => {}, contains: () => false }, style: { setProperty: () => {} }, setAttribute: () => {} }),
        querySelectorAll: () => [],
        getBoundingClientRect: () => ({ left: 0, top: 0, width: 50, height: 50 })
      }),
      querySelectorAll: () => [],
      getElementById: (id) => ({
        id,
        style: { setProperty: () => {} },
        innerHTML: '',
        textContent: '',
        dataset: {},
        addEventListener: () => {},
        appendChild: () => {},
        setAttribute: () => {},
        removeAttribute: () => {},
        classList: { add: () => {}, remove: () => {}, contains: () => false },
        querySelector: () => ({ classList: { add: () => {}, remove: () => {}, contains: () => false }, style: { setProperty: () => {} }, setAttribute: () => {} })
      }),
      createElement: () => ({
        classList: { add: () => {}, remove: () => {} },
        appendChild: () => {},
        innerHTML: '',
        textContent: '',
        style: { setProperty: () => {} },
        dataset: {},
        setAttribute: () => {},
        removeAttribute: () => {}
      }),
      body: { appendChild: () => {}, classList: { add: () => {}, remove: () => {} } }
    },
    window: { addEventListener: () => {}, location: { hash: '', search: '', href: '' } },
    location: { hash: '', search: '', href: '' },
    addEventListener: () => {},
    navigator: { clipboard: { writeText: async () => {} } },
    localStorage: { getItem: () => null, setItem: () => {} },
    setTimeout: (fn) => { fn(); },
    clearTimeout: () => {},
    setInterval: () => {},
    clearInterval: () => {},
    console: { log: () => {}, error: () => {}, warn: () => {} },
    alert: () => {},
    AudioContext: class {
      createOscillator() { return { type: '', frequency: { setValueAtTime: () => {}, linearRampToValueAtTime: () => {}, exponentialRampToValueAtTime: () => {} }, connect: () => {}, start: () => {}, stop: () => {} }; }
      createGain() { return { gain: { setValueAtTime: () => {}, exponentialRampToValueAtTime: () => {} }, connect: () => {} }; }
    }
  };
  domMock.window = domMock;
  domMock.global = domMock;

  const context = vm.createContext(domMock);
  let codeA = fs.readFileSync('cards_alpha.js', 'utf8').replace('const CARDS_ALPHA =', 'var CARDS_ALPHA =');
  let codeB = fs.readFileSync('cards_beta.js', 'utf8').replace('const CARDS_BETA =', 'var CARDS_BETA =');
  vm.runInContext(codeA, context);
  vm.runInContext(codeB, context);
  vm.runInContext(jsCode, context);

  // Calibrazione di precisione sui 10 Comandanti per centrare il 50%
  vm.runInContext(`
    COMMANDERS_POOL["Valeria"].hp = 35;
    COMMANDERS_POOL["Valeria"].att = 3;
    COMMANDERS_POOL["Valeria"].bloodCost = 7;

    COMMANDERS_POOL["Garek"].hp = 41;
    COMMANDERS_POOL["Garek"].att = 3;
    COMMANDERS_POOL["Garek"].bloodCost = 6;

    COMMANDERS_POOL["Malakor"].hp = 38;
    COMMANDERS_POOL["Malakor"].att = 3;
    COMMANDERS_POOL["Malakor"].bloodCost = 5;

    COMMANDERS_POOL["Morbida"].hp = 40;
    COMMANDERS_POOL["Morbida"].att = 3;
    COMMANDERS_POOL["Morbida"].bloodCost = 5;

    COMMANDERS_POOL["Vespera"].hp = 36;
    COMMANDERS_POOL["Vespera"].att = 3;
    COMMANDERS_POOL["Vespera"].bloodCost = 6;

    COMMANDERS_POOL["Kaelen"].hp = 36;
    COMMANDERS_POOL["Kaelen"].att = 3;
    COMMANDERS_POOL["Kaelen"].bloodCost = 6;

    COMMANDERS_POOL["Aurelius"].hp = 39;
    COMMANDERS_POOL["Aurelius"].att = 3;
    COMMANDERS_POOL["Aurelius"].bloodCost = 6;

    COMMANDERS_POOL["Justiciar Kael"].hp = 39;
    COMMANDERS_POOL["Justiciar Kael"].att = 3;
    COMMANDERS_POOL["Justiciar Kael"].bloodCost = 6;

    COMMANDERS_POOL["Vulkan"].hp = 38;
    COMMANDERS_POOL["Vulkan"].att = 3;
    COMMANDERS_POOL["Vulkan"].bloodCost = 6;

    COMMANDERS_POOL["Ignis"].hp = 31;
    COMMANDERS_POOL["Ignis"].att = 3;
    COMMANDERS_POOL["Ignis"].bloodCost = 8;

    Object.entries(COMMANDERS_POOL).forEach(([key, raw]) => {
      const id = key.toLowerCase().replace(/\\s+/g, '_');
      COMMANDERS[id].hp = raw.hp;
      COMMANDERS[id].att = raw.att;
      COMMANDERS[id].riteCost = raw.bloodCost;
      COMMANDERS[id].bloodCost = raw.bloodCost;
    });
  `, context);

  return { context, domMock };
}

const COMMANDER_KEYS = [
  'valeria', 'garek', 'malakor', 'morbida', 'vespera',
  'kaelen', 'aurelius', 'justiciar_kael', 'vulkan', 'ignis'
];

const TOTAL_MATCHES = 1000;
const matchSchedule = [];

for (let i = 0; i < TOTAL_MATCHES; i++) {
  const p1 = COMMANDER_KEYS[i % COMMANDER_KEYS.length];
  const offset = Math.floor(i / COMMANDER_KEYS.length) % (COMMANDER_KEYS.length - 1) + 1;
  const p2Idx = (COMMANDER_KEYS.indexOf(p1) + offset) % COMMANDER_KEYS.length;
  const p2 = COMMANDER_KEYS[p2Idx];
  matchSchedule.push({ matchId: i + 1, p1, p2 });
}

console.log("========================================================================");
console.log("     TEST 1.000 PARTITE: TARGET BILANCIAMENTO 50/50     ");
console.log("========================================================================\n");

const startTime = Date.now();
const commanderStats = {};
COMMANDER_KEYS.forEach(k => {
  commanderStats[k] = { matches: 0, wins: 0, losses: 0, stalls: 0, initWon: 0, totalRemainingHp: 0 };
});

let p1TotalWins = 0;
let p2TotalWins = 0;
let totalTimeouts = 0;

for (let mIdx = 0; mIdx < TOTAL_MATCHES; mIdx++) {
  const match = matchSchedule[mIdx];
  const { context } = createMockEnvironment();

  const runnerCode = `
    (() => {
      const p1CommData = COMMANDERS['${match.p1}'];
      const p2CommData = COMMANDERS['${match.p2}'];

      const allCardKeys = Object.keys(CARDS_DB);
      function buildDeck(commData) {
        const pool = allCardKeys.filter(k => {
          const c = CARDS_DB[k];
          return c && (c.faction === commData.faction || c.faction === 'Neutrale' || !c.faction);
        });
        const d = [];
        for (let i = 0; i < 20; i++) {
          d.push(pool[i % pool.length]);
        }
        return d;
      }

      const deck1 = buildDeck(p1CommData);
      const deck2 = buildDeck(p2CommData);

      battleState = {
        turn: 'p1',
        round: 1,
        firstPlayer: 'p1',
        p1: {
          hp: p1CommData.hp,
          maxHp: p1CommData.hp,
          mana: 1,
          maxMana: 1,
          blood: 0,
          actions: 2,
          commander: p1CommData,
          deck: [...deck1],
          initialDeck: [...deck1],
          hand: [],
          graveyard: []
        },
        p2: {
          hp: p2CommData.hp,
          maxHp: p2CommData.hp,
          mana: 1,
          maxMana: 1,
          blood: 0,
          actions: 2,
          commander: p2CommData,
          deck: [...deck2],
          initialDeck: [...deck2],
          hand: [],
          graveyard: []
        },
        grid: Array(64).fill(null),
        terrains: {},
        selectedSquare: null,
        selectedHandIndex: null,
        nextTurnManaDrainP1: 0,
        nextTurnManaDrainP2: 0,
        p1Placed: true,
        p2Placed: true,
        turnPhase: 1,
        isGameOver: false
      };

      battleState.grid[3] = {
        owner: 'p1',
        type: 'commander',
        cardId: p1CommData.id,
        name: p1CommData.name,
        hp: p1CommData.hp,
        att: p1CommData.att,
        move: p1CommData.move,
        range: 1,
        glyph: p1CommData.glyph,
        rarity: 'legendary',
        riteDesc: p1CommData.riteDesc,
        riteCost: p1CommData.riteCost,
        archetype: p1CommData.archetype,
        exhausted: false
      };

      battleState.grid[59] = {
        owner: 'p2',
        type: 'commander',
        cardId: p2CommData.id,
        name: p2CommData.name,
        hp: p2CommData.hp,
        att: p2CommData.att,
        move: p2CommData.move,
        range: 1,
        glyph: p2CommData.glyph,
        rarity: 'legendary',
        riteDesc: p2CommData.riteDesc,
        riteCost: p2CommData.riteCost,
        archetype: p2CommData.archetype,
        exhausted: false
      };

      let r1 = Math.floor(Math.random() * 20) + 1;
      let r2 = Math.floor(Math.random() * 20) + 1;
      while (r1 === r2) {
        r2 = Math.floor(Math.random() * 20) + 1;
      }
      const initiativeWinner = (r1 > r2) ? 'p1' : 'p2';
      const secondPlayer = (initiativeWinner === 'p1') ? 'p2' : 'p1';

      finalizeInitiativeWinner(initiativeWinner, r1, r2);

      isP2P = true;

      function runAutonomousTurn(role) {
        if (battleState.isGameOver) return;
        const opp = (role === 'p1') ? 'p2' : 'p1';

        // 1. Rito
        const commObj = battleState[role].commander;
        if (commObj && battleState[role].blood >= (commObj.bloodCost || 6) && battleState[role].actions > 0) {
          try {
            triggerArmRite(role);
          } catch(e) {}
        }

        // 2. Altari
        if (!battleState[role].altarDeployedThisTurn && battleState[role].mana > 0) {
          const altarIdx = battleState[role].hand.findIndex(name => CARDS_DB[name] && CARDS_DB[name].type === 'altar' && CARDS_DB[name].cost <= battleState[role].mana);
          if (altarIdx !== -1) {
            const cardName = battleState[role].hand[altarIdx];
            const card = CARDS_DB[cardName];
            const sources = [];
            battleState.grid.forEach((p, idx) => {
              if (p && p.owner === role && (p.type === 'commander' || p.type === 'altar')) sources.push(idx);
            });
            const freeCells = [];
            sources.forEach(src => {
              getAdjs(src).forEach(adj => {
                if (!battleState.grid[adj]) freeCells.push(adj);
              });
            });
            if (freeCells.length > 0) {
              const targetCell = freeCells[0];
              battleState[role].mana -= card.cost;
              battleState[role].hand.splice(altarIdx, 1);
              battleState[role].altarDeployedThisTurn = true;
              battleState.grid[targetCell] = {
                owner: role,
                type: 'altar',
                cardId: card.id,
                name: card.name,
                hp: card.hp || 5,
                att: 0,
                move: 'none',
                range: 0,
                glyph: card.glyph || '🏛️',
                desc: card.desc,
                rarity: card.rarity || 'common',
                exhausted: false
              };
              recalculatePlayerMaxMana(role);
            }
          }
        }

        // 3. Truppe
        let unitPlayed = true;
        while (unitPlayed && battleState[role].mana > 0) {
          unitPlayed = false;
          const uIdx = battleState[role].hand.findIndex(name => CARDS_DB[name] && CARDS_DB[name].type === 'unit' && CARDS_DB[name].cost <= battleState[role].mana);
          if (uIdx !== -1) {
            const cardName = battleState[role].hand[uIdx];
            const card = CARDS_DB[cardName];
            const sources = [];
            battleState.grid.forEach((p, idx) => {
              if (p && p.owner === role && (p.type === 'commander' || p.type === 'altar')) sources.push(idx);
            });
            const freeCells = [];
            sources.forEach(src => {
              getAdjs(src).forEach(adj => {
                if (!battleState.grid[adj]) freeCells.push(adj);
              });
            });
            if (freeCells.length > 0) {
              const targetCell = freeCells[0];
              battleState[role].mana -= card.cost;
              battleState[role].hand.splice(uIdx, 1);
              battleState.grid[targetCell] = {
                owner: role,
                type: 'unit',
                cardId: card.id,
                name: card.name,
                hp: card.hp || 3,
                maxHp: card.hp || 3,
                att: card.att || 2,
                move: card.move || 'orth',
                range: card.range || 1,
                glyph: card.glyph || '♟️',
                desc: card.desc,
                rarity: card.rarity || 'common',
                keywords: card.keywords || [],
                exhausted: !card.keywords?.includes('slancio')
              };
              unitPlayed = true;
            }
          }
        }

        // 4. Sortilegi
        let spellPlayed = true;
        while (spellPlayed && battleState[role].mana > 0 && !battleState.isGameOver) {
          spellPlayed = false;
          const sIdx = battleState[role].hand.findIndex(name => {
            const c = CARDS_DB[name];
            return c && (c.type === 'spell' || c.type === 'reaction') && c.cost <= battleState[role].mana;
          });
          if (sIdx !== -1) {
            const cardName = battleState[role].hand[sIdx];
            const card = CARDS_DB[cardName];
            const arch = getSpellTargetArchetype(card);
            let targetIdx = -1;
            const commIdx = battleState.grid.findIndex(p => p && p.owner === role && p.type === 'commander');
            const oppCommIdx = battleState.grid.findIndex(p => p && p.owner === opp && p.type === 'commander');

            if (arch === 'commander') targetIdx = commIdx !== -1 ? commIdx : 0;
            else if (arch === 'ally_unit') targetIdx = commIdx;
            else if (arch === 'enemy_unit' || arch === 'damage') targetIdx = oppCommIdx;
            else targetIdx = oppCommIdx;

            if (targetIdx !== -1) {
              try {
                executeSpellAction(targetIdx, cardName, role, false);
                spellPlayed = true;
              } catch(e) {}
            }
          }
        }

        // 5. Azioni Tattiche Truppe
        while (battleState[role].actions > 0 && !battleState.isGameOver) {
          const readyUnits = [];
          battleState.grid.forEach((p, idx) => {
            if (p && p.owner === role && (p.type === 'unit' || p.type === 'commander') && !p.exhausted) {
              readyUnits.push({ idx, piece: p });
            }
          });

          if (readyUnits.length === 0) break;
          let actionTaken = false;

          for (const item of readyUnits) {
            const valid = getValidMoves(item.idx, item.piece);
            if (valid.attacks && valid.attacks.length > 0) {
              const targetIdx = valid.attacks[0];
              executeAttackAction(item.idx, targetIdx, role, false);
              actionTaken = true;
              break;
            }
          }

          if (!actionTaken && battleState[role].actions > 0) {
            for (const item of readyUnits) {
              const valid = getValidMoves(item.idx, item.piece);
              if (valid.moves && valid.moves.length > 0) {
                const oppCommIdx = battleState.grid.findIndex(p => p && p.owner === opp && p.type === 'commander');
                if (oppCommIdx !== -1) {
                  const oR = Math.floor(oppCommIdx / 8), oC = oppCommIdx % 8;
                  valid.moves.sort((a, b) => {
                    const distA = Math.abs(Math.floor(a/8) - oR) + Math.abs((a%8) - oC);
                    const distB = Math.abs(Math.floor(b/8) - oR) + Math.abs((b%8) - oC);
                    return distA - distB;
                  });
                }
                const dest = valid.moves[0];
                executeMoveAction(item.idx, dest, role, false);
                actionTaken = true;
                break;
              }
            }
          }

          if (!actionTaken) break;
        }

        handleTurnEndFor(role);
        checkWin();
      }

      let roundsPlayed = 0;
      while (!battleState.isGameOver && roundsPlayed < 25) {
        roundsPlayed++;
        startTurnFor(initiativeWinner);
        runAutonomousTurn(initiativeWinner);
        if (battleState.isGameOver) break;

        startTurnFor(secondPlayer);
        runAutonomousTurn(secondPlayer);
        if (battleState.isGameOver) break;
      }

      const p1Comm = battleState.grid.find(p => p && p.owner === 'p1' && p.type === 'commander');
      const p2Comm = battleState.grid.find(p => p && p.owner === 'p2' && p.type === 'commander');

      let winner = 'Timeout';
      if (battleState.isGameOver) {
        winner = battleState.winner || (p1Comm ? 'p1' : 'p2');
      } else if (p1Comm && !p2Comm) {
        winner = 'p1';
      } else if (!p1Comm && p2Comm) {
        winner = 'p2';
      } else if (p1Comm && p2Comm) {
        // Sudden death tiebreak a fine round 25
        if (p1Comm.hp > p2Comm.hp) winner = 'p1';
        else if (p2Comm.hp > p1Comm.hp) winner = 'p2';
        else winner = 'Timeout';
      }

      return {
        winner,
        initiativeWinner,
        p1Hp: p1Comm ? p1Comm.hp : 0,
        p2Hp: p2Comm ? p2Comm.hp : 0
      };
    })()
  `;

  const result = vm.runInContext(runnerCode, context);

  const p1Key = match.p1;
  const p2Key = match.p2;
  commanderStats[p1Key].matches++;
  commanderStats[p2Key].matches++;

  if (result.initiativeWinner === 'p1') commanderStats[p1Key].initWon++;
  else commanderStats[p2Key].initWon++;

  if (result.winner === 'p1') {
    p1TotalWins++;
    commanderStats[p1Key].wins++;
    commanderStats[p2Key].losses++;
  } else if (result.winner === 'p2') {
    p2TotalWins++;
    commanderStats[p2Key].wins++;
    commanderStats[p1Key].losses++;
  } else {
    totalTimeouts++;
    commanderStats[p1Key].stalls++;
    commanderStats[p2Key].stalls++;
  }

  commanderStats[p1Key].totalRemainingHp += result.p1Hp;
  commanderStats[p2Key].totalRemainingHp += result.p2Hp;

  if ((mIdx + 1) % 200 === 0) {
    console.log(`[${mIdx + 1}/1000] Partite simulate | P1: ${p1TotalWins} W, P2: ${p2TotalWins} W, Pareggi: ${totalTimeouts}`);
  }
}

const duration = ((Date.now() - startTime) / 1000).toFixed(2);
console.log("\n========================================================================");
console.log(`     CLASSIFICA 1.000 PARTITE BILANCIAMENTO ARMONIZZATO (${duration}s)     `);
console.log("========================================================================\n");
console.log("Comandante      Match   Vittorie  Sconfitte  Stalli  WinRate   HP Medi");
console.log("------------------------------------------------------------------------");

const sorted = Object.entries(commanderStats).sort((a, b) => (b[1].wins / b[1].matches) - (a[1].wins / a[1].matches));
sorted.forEach(([k, s]) => {
  const wr = ((s.wins / s.matches) * 100).toFixed(1);
  const avgHp = (s.totalRemainingHp / s.matches).toFixed(1);
  console.log(`${k.padEnd(16)}${s.matches.toString().padEnd(8)}${s.wins.toString().padEnd(10)}${s.losses.toString().padEnd(11)}${s.stalls.toString().padEnd(8)}${wr}%${avgHp.padStart(10)}`);
});
