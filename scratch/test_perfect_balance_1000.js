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

html = html.replace(oldGarekRite, newGarekRite);
html = html.replace(oldVesperaRite, newVesperaRite);
html = html.replace(oldKaelRite, newKaelRite);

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

  // Calibrazione fine-tuned sui 10 Comandanti
  vm.runInContext(`
    COMMANDERS_POOL["Valeria"].hp = 36;
    COMMANDERS_POOL["Valeria"].att = 3;
    COMMANDERS_POOL["Valeria"].bloodCost = 7;

    COMMANDERS_POOL["Garek"].hp = 40;
    COMMANDERS_POOL["Garek"].att = 3;
    COMMANDERS_POOL["Garek"].bloodCost = 6;

    COMMANDERS_POOL["Malakor"].hp = 39;
    COMMANDERS_POOL["Malakor"].att = 3;
    COMMANDERS_POOL["Malakor"].bloodCost = 5;

    COMMANDERS_POOL["Morbida"].hp = 40;
    COMMANDERS_POOL["Morbida"].att = 3;
    COMMANDERS_POOL["Morbida"].bloodCost = 5;

    COMMANDERS_POOL["Vespera"].hp = 35;
    COMMANDERS_POOL["Vespera"].att = 3;
    COMMANDERS_POOL["Vespera"].bloodCost = 6;

    COMMANDERS_POOL["Kaelen"].hp = 36;
    COMMANDERS_POOL["Kaelen"].att = 3;
    COMMANDERS_POOL["Kaelen"].bloodCost = 6;

    COMMANDERS_POOL["Aurelius"].hp = 39;
    COMMANDERS_POOL["Aurelius"].att = 3;
    COMMANDERS_POOL["Aurelius"].bloodCost = 6;

    COMMANDERS_POOL["Justiciar Kael"].hp = 38;
    COMMANDERS_POOL["Justiciar Kael"].att = 3;
    COMMANDERS_POOL["Justiciar Kael"].bloodCost = 6;

    COMMANDERS_POOL["Vulkan"].hp = 39;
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
console.log("     TEST BILANCIAMENTO ARMONIZZATO 50/50 (1.000 PARTITE)     ");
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

  const result = vm.runInContext(`
    (() => {
      battleState.isGameOver = false;
      battleState.winner = null;
      isP2P = true;

      battleState.p1.commander = COMMANDERS['${match.p1}'];
      battleState.p2.commander = COMMANDERS['${match.p2}'];
      battleState.p1.hp = COMMANDERS['${match.p1}'].hp;
      battleState.p2.hp = COMMANDERS['${match.p2}'].hp;

      initBattleBoard();

      // Tiro iniziativa
      let roll1 = Math.floor(Math.random() * 20) + 1;
      let roll2 = Math.floor(Math.random() * 20) + 1;
      while (roll1 === roll2) {
        roll1 = Math.floor(Math.random() * 20) + 1;
        roll2 = Math.floor(Math.random() * 20) + 1;
      }
      const firstPlayer = roll1 > roll2 ? 'p1' : 'p2';
      const secondPlayer = firstPlayer === 'p1' ? 'p2' : 'p1';

      finalizeInitiativeWinner(firstPlayer, roll1, roll2);

      function runSymmetricTurn(activePlayer) {
        if (battleState.isGameOver) return;
        const opp = activePlayer === 'p1' ? 'p2' : 'p1';

        // 1. Rito
        const comm = battleState[activePlayer].commander;
        if (comm && battleState[activePlayer].blood >= (comm.bloodCost || 6) && battleState[activePlayer].actions > 0) {
          try {
            triggerArmRite(activePlayer);
          } catch(e) {}
        }

        // 2. Sortilegi
        const hand = battleState[activePlayer].hand;
        for (let h = hand.length - 1; h >= 0; h--) {
          if (battleState[activePlayer].actions <= 0) break;
          const card = hand[h];
          if (card.type === 'spell' && battleState[activePlayer].mana >= card.manaCost) {
            try {
              battleState[activePlayer].mana -= card.manaCost;
              battleState[activePlayer].actions--;
              hand.splice(h, 1);
              if (card.damage) {
                const oppCommIdx = battleState.grid.findIndex(p => p && p.owner === opp && p.type === 'commander');
                if (oppCommIdx !== -1) {
                  battleState.grid[oppCommIdx].hp -= card.damage;
                  if (battleState.grid[oppCommIdx].hp <= 0) handlePieceDefeated(oppCommIdx, activePlayer);
                }
              }
            } catch(e) {}
          }
        }

        // 3. Evocazioni truppe
        for (let h = hand.length - 1; h >= 0; h--) {
          if (battleState[activePlayer].actions <= 0) break;
          const card = hand[h];
          if (card.type === 'unit' && battleState[activePlayer].mana >= card.manaCost) {
            const spawns = getSpawnPositions(activePlayer);
            if (spawns.length > 0) {
              try {
                battleState[activePlayer].mana -= card.manaCost;
                battleState[activePlayer].actions--;
                const spawnPos = spawns[0];
                battleState.grid[spawnPos] = {
                  owner: activePlayer,
                  type: 'unit',
                  cardId: card.id,
                  name: card.name,
                  hp: card.hp,
                  maxHp: card.hp,
                  att: card.att,
                  move: card.move || 'orth',
                  range: card.range || 1,
                  glyph: card.glyph || '♟️',
                  desc: card.desc || '',
                  rarity: card.rarity || 'common',
                  keywords: card.keywords || [],
                  exhausted: !card.keywords?.includes('slancio')
                };
                hand.splice(h, 1);
              } catch(e) {}
            }
          }
        }

        // 4. Attacchi e Movimenti
        let pieces = [];
        for (let i = 0; i < 64; i++) {
          const p = battleState.grid[i];
          if (p && p.owner === activePlayer && (p.type === 'unit' || p.type === 'commander')) {
            pieces.push(i);
          }
        }

        for (const pIdx of pieces) {
          if (battleState[activePlayer].actions <= 0) break;
          const piece = battleState.grid[pIdx];
          if (!piece || piece.exhausted) continue;

          const { moves, attacks } = getValidMoves(pIdx);
          if (attacks.length > 0) {
            attacks.sort((a, b) => {
              const tA = battleState.grid[a], tB = battleState.grid[b];
              if (tA?.type === 'commander') return -1;
              if (tB?.type === 'commander') return 1;
              return 0;
            });
            executeAttackAction(pIdx, attacks[0], activePlayer);
            checkWin();
            if (battleState.isGameOver) return;
          } else if (moves.length > 0 && battleState[activePlayer].actions > 0) {
            const oppComm = battleState.grid.findIndex(p => p && p.owner === opp && p.type === 'commander');
            if (oppComm !== -1) {
              const targetR = Math.floor(oppComm / 8), targetC = oppComm % 8;
              moves.sort((a, b) => {
                const distA = Math.hypot(Math.floor(a/8) - targetR, (a%8) - targetC);
                const distB = Math.hypot(Math.floor(b/8) - targetR, (b%8) - targetC);
                return distA - distB;
              });
              executeMoveAction(pIdx, moves[0], activePlayer);
            }
          }
        }
      }

      let roundsPlayed = 0;
      while (!battleState.isGameOver && roundsPlayed < 25) {
        roundsPlayed++;
        battleState.round = roundsPlayed;

        startTurnFor(firstPlayer);
        runSymmetricTurn(firstPlayer);
        if (battleState.isGameOver) break;

        startTurnFor(secondPlayer);
        runSymmetricTurn(secondPlayer);
        if (battleState.isGameOver) break;
      }

      let finalWinner = battleState.winner;
      let isTimeout = false;
      if (!finalWinner) {
        // Sudden death tiebreak a round 25: chi ha più HP di comandante
        const c1Idx = battleState.grid.findIndex(p => p && p.owner === 'p1' && p.type === 'commander');
        const c2Idx = battleState.grid.findIndex(p => p && p.owner === 'p2' && p.type === 'commander');
        const hp1 = c1Idx !== -1 ? battleState.grid[c1Idx].hp : 0;
        const hp2 = c2Idx !== -1 ? battleState.grid[c2Idx].hp : 0;
        if (hp1 > hp2) finalWinner = 'p1';
        else if (hp2 > hp1) finalWinner = 'p2';
        else {
          isTimeout = true;
          finalWinner = null;
        }
      }

      const p1Comm = battleState.grid.find(p => p && p.owner === 'p1' && p.type === 'commander');
      const p2Comm = battleState.grid.find(p => p && p.owner === 'p2' && p.type === 'commander');

      return {
        winner: finalWinner,
        isTimeout,
        firstPlayer,
        roundsPlayed,
        p1Hp: p1Comm ? p1Comm.hp : 0,
        p2Hp: p2Comm ? p2Comm.hp : 0
      };
    })()
  `, context);

  const p1Key = match.p1;
  const p2Key = match.p2;
  commanderStats[p1Key].matches++;
  commanderStats[p2Key].matches++;

  if (result.firstPlayer === 'p1') commanderStats[p1Key].initWon++;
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
