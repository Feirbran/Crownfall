const fs = require('fs');
const vm = require('vm');

const html = fs.readFileSync('index.html', 'utf8');
const scriptStart = html.indexOf('<script>');
const scriptEnd = html.lastIndexOf('</script>');
let jsCode = html.substring(scriptStart + '<script>'.length, scriptEnd);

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
    console: { log: () => {}, error: console.error, warn: () => {} },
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

  // Applica bilanciamenti ricalibrati nel context per la simulazione
  vm.runInContext(`
    // Valeria: Defensive anchor - HP 36 (Aura already provides -1 dmg reduction)
    COMMANDERS_POOL["Valeria"].hp = 36;
    COMMANDERS_POOL["Valeria"].att = 3;
    COMMANDERS_POOL["Valeria"].bloodCost = 7;

    // Garek: Knight mobility - HP 41, bloodCost 6
    COMMANDERS_POOL["Garek"].hp = 41;
    COMMANDERS_POOL["Garek"].att = 3;
    COMMANDERS_POOL["Garek"].bloodCost = 6;

    // Malakor: Flesh bond - HP 39, bloodCost 5
    COMMANDERS_POOL["Malakor"].hp = 39;
    COMMANDERS_POOL["Malakor"].att = 3;
    COMMANDERS_POOL["Malakor"].bloodCost = 5;

    // Morbida: Diagonal movement - HP 39, bloodCost 5
    COMMANDERS_POOL["Morbida"].hp = 39;
    COMMANDERS_POOL["Morbida"].att = 3;
    COMMANDERS_POOL["Morbida"].bloodCost = 5;

    // Vespera: Drag aura - HP 34, bloodCost 7
    COMMANDERS_POOL["Vespera"].hp = 34;
    COMMANDERS_POOL["Vespera"].att = 3;
    COMMANDERS_POOL["Vespera"].bloodCost = 7;

    // Kaelen: Gravitational rift - HP 35, bloodCost 6
    COMMANDERS_POOL["Kaelen"].hp = 35;
    COMMANDERS_POOL["Kaelen"].att = 3;
    COMMANDERS_POOL["Kaelen"].bloodCost = 6;

    // Aurelius: Silence aura - HP 40, bloodCost 6
    COMMANDERS_POOL["Aurelius"].hp = 40;
    COMMANDERS_POOL["Aurelius"].att = 3;
    COMMANDERS_POOL["Aurelius"].bloodCost = 6;

    // Justiciar Kael: Law seal - HP 39, bloodCost 6
    COMMANDERS_POOL["Justiciar Kael"].hp = 39;
    COMMANDERS_POOL["Justiciar Kael"].att = 3;
    COMMANDERS_POOL["Justiciar Kael"].bloodCost = 6;

    // Vulkan: Forge altar sacrifice - HP 39, bloodCost 6
    COMMANDERS_POOL["Vulkan"].hp = 39;
    COMMANDERS_POOL["Vulkan"].att = 3;
    COMMANDERS_POOL["Vulkan"].bloodCost = 6;

    // Ignis: Scaling ATT from altars - HP 33, bloodCost 8
    COMMANDERS_POOL["Ignis"].hp = 33;
    COMMANDERS_POOL["Ignis"].att = 3;
    COMMANDERS_POOL["Ignis"].bloodCost = 8;

    // Rigenera COMMANDERS con i nuovi parametri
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
console.log(`     TEST BILANCIAMENTO ARMONIZZATO 1.000 PARTITE     `);
console.log("========================================================================\n");

const startTime = Date.now();
const commanderStats = {};
COMMANDER_KEYS.forEach(k => {
  commanderStats[k] = {
    matches: 0,
    wins: 0,
    losses: 0,
    timeouts: 0,
    initiativeRollsWon: 0,
    finalRemainingHpSum: 0
  };
});

let p1TotalWins = 0;
let p2TotalWins = 0;
let totalTimeouts = 0;
let p1InitiativeWins = 0;
let p2InitiativeWins = 0;

for (let i = 0; i < matchSchedule.length; i++) {
  const m = matchSchedule[i];
  const { context } = createMockEnvironment();

  try {
    const res = vm.runInContext(`
      (() => {
        isP2P = true;
        const p1CommData = COMMANDERS['${m.p1}'];
        const p2CommData = COMMANDERS['${m.p2}'];

        function buildFactionDeck(comm) {
          const fac = comm.faction;
          const facCards = Object.values(CARDS_DB).filter(c => c.faction === fac);
          const neutralCards = Object.values(CARDS_DB).filter(c => c.faction === 'Neutral');
          
          const altars = facCards.filter(c => c.type === 'altar').concat(neutralCards.filter(c => c.type === 'altar'));
          const units = facCards.filter(c => c.type === 'unit').concat(neutralCards.filter(c => c.type === 'unit'));
          const spells = facCards.filter(c => c.type === 'spell' || c.type === 'reaction').concat(neutralCards.filter(c => c.type === 'spell'));

          const deck = [];
          for (let i = 0; i < 4; i++) deck.push((altars[i % altars.length] || { name: 'Altare del Ferro' }).name);
          for (let i = 0; i < 12; i++) deck.push((units[i % units.length] || { name: 'Fante Corazzato' }).name);
          for (let i = 0; i < 8; i++) deck.push((spells[i % spells.length] || { name: 'Giuramento Ancestrale' }).name);
          return shuffleDeck(deck);
        }

        const deck1 = buildFactionDeck(p1CommData);
        const deck2 = buildFactionDeck(p2CommData);

        battleState = {
          isP2P: true,
          myRole: 'p1',
          phase: 'active',
          turn: 'p1',
          firstPlayer: null,
          round: 1,
          p1: {
            name: p1CommData.name,
            commander: p1CommData,
            hp: p1CommData.hp,
            mana: 1,
            maxMana: 1,
            blood: 0,
            actions: 2,
            altarDeployedThisTurn: false,
            deck: [...deck1],
            initialDeck: [...deck1],
            hand: [],
            graveyard: []
          },
          p2: {
            name: p2CommData.name,
            commander: p2CommData,
            hp: p2CommData.hp,
            mana: 1,
            maxMana: 1,
            blood: 0,
            actions: 2,
            altarDeployedThisTurn: false,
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

        battleState.firstPlayer = initiativeWinner;
        battleState.turn = initiativeWinner;

        for (let k = 0; k < 4; k++) { drawCard('p1'); drawCard('p2'); }

        let roundsPlayed = 0;
        let turnsPlayed = 0;

        function runAutonomousTurn(role) {
          if (battleState.isGameOver) return;
          const opp = (role === 'p1') ? 'p2' : 'p1';

          battleState.turn = role;
          battleState.turnPhase = 1;

          // 1. Schiera Altare
          if (!battleState[role].altarDeployedThisTurn) {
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

          // 2. Schiera Truppe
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
                  hp: card.hp,
                  att: card.att,
                  move: card.move || 'orth',
                  range: card.range || 1,
                  glyph: card.glyph,
                  desc: card.desc,
                  rarity: card.rarity || 'common',
                  exhausted: !card.slancio
                };
                unitPlayed = true;
              }
            }
          }

          // 3. Sortilegi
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

              if (arch === 'commander') {
                targetIdx = commIdx !== -1 ? commIdx : 0;
              } else if (arch === 'ally_unit') {
                const allyUnit = battleState.grid.findIndex(p => p && p.owner === role && p.type === 'unit');
                targetIdx = allyUnit !== -1 ? allyUnit : commIdx;
              } else if (arch === 'ally_altar') {
                targetIdx = battleState.grid.findIndex(p => p && p.owner === role && (p.type === 'altar' || p.type === 'wall'));
              } else if (arch === 'sacrifice_ally') {
                targetIdx = battleState.grid.findIndex(p => p && p.owner === role && p.type !== 'commander');
              } else if (arch === 'enemy_altar') {
                targetIdx = battleState.grid.findIndex(p => p && p.owner === opp && (p.type === 'altar' || p.type === 'wall'));
              } else if (arch === 'enemy_unit') {
                const enemyUnit = battleState.grid.findIndex(p => p && p.owner === opp && p.type === 'unit');
                targetIdx = enemyUnit !== -1 ? enemyUnit : oppCommIdx;
              } else if (arch === 'free_cell') {
                if (commIdx !== -1) {
                  const free = getAdjs(commIdx).find(adj => !battleState.grid[adj]);
                  if (free !== undefined) targetIdx = free;
                }
              } else {
                targetIdx = oppCommIdx;
              }

              if (targetIdx !== -1 && targetIdx !== undefined) {
                try {
                  executeSpellAction(targetIdx, cardName, role, false);
                  spellPlayed = true;
                } catch (e) {
                  battleState[role].hand.splice(sIdx, 1);
                  battleState[role].graveyard.push(cardName);
                }
              }
            }
          }

          // 4. Rito Supremo
          const comm = battleState[role].commander;
          if (comm && battleState[role].blood >= comm.riteCost && !battleState[role].riteUsedThisTurn && battleState[role].actions >= 1) {
            try {
              executeRiteAction(role, false);
            } catch (e) {}
          }

          // 5. Azioni Combattimento / Movimento
          battleState.turnPhase = 2;

          while (battleState[role].actions > 0 && !battleState.isGameOver) {
            const readyUnits = [];
            battleState.grid.forEach((p, idx) => {
              if (p && p.owner === role && !p.exhausted && p.type !== 'altar' && p.type !== 'wall') {
                readyUnits.push({ idx, piece: p });
              }
            });

            if (readyUnits.length === 0) break;
            let actionTaken = false;

            // Priorità 1: Attacco
            for (const item of readyUnits) {
              const valid = getValidMoves(item.idx, item.piece);
              if (valid.attacks && valid.attacks.length > 0) {
                const targetIdx = valid.attacks[0];
                executeAttackAction(item.idx, targetIdx, role, false);
                actionTaken = true;
                break;
              }
            }

            // Priorità 2: Movimento verso il nemico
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
          turnsPlayed++;
          checkWin();
        }

        while (!battleState.isGameOver && roundsPlayed < 25) {
          roundsPlayed++;
          startTurnFor(initiativeWinner);
          runAutonomousTurn(initiativeWinner);
          if (battleState.isGameOver) break;

          startTurnFor(secondPlayer);
          runAutonomousTurn(secondPlayer);
          if (battleState.isGameOver) break;
        }

        const p1CommRemaining = battleState.grid.find(p => p && p.owner === 'p1' && p.type === 'commander');
        const p2CommRemaining = battleState.grid.find(p => p && p.owner === 'p2' && p.type === 'commander');

        let winner = 'Timeout';
        if (battleState.isGameOver) {
          winner = battleState.winner || (p1CommRemaining ? 'p1' : 'p2');
        } else if (p1CommRemaining && !p2CommRemaining) {
          winner = 'p1';
        } else if (!p1CommRemaining && p2CommRemaining) {
          winner = 'p2';
        }

        return {
          roundsPlayed,
          turnsPlayed,
          initiativeWinner,
          winner,
          p1FinalHp: battleState.p1.hp,
          p2FinalHp: battleState.p2.hp
        };
      })()
    `, context);

    const s1 = commanderStats[m.p1];
    const s2 = commanderStats[m.p2];
    s1.matches++;
    s2.matches++;

    if (res.initiativeWinner === 'p1') {
      p1InitiativeWins++;
      s1.initiativeRollsWon++;
    } else {
      p2InitiativeWins++;
      s2.initiativeRollsWon++;
    }

    s1.finalRemainingHpSum += Math.max(0, res.p1FinalHp);
    s2.finalRemainingHpSum += Math.max(0, res.p2FinalHp);

    if (res.winner === 'p1') {
      p1TotalWins++;
      s1.wins++;
      s2.losses++;
    } else if (res.winner === 'p2') {
      p2TotalWins++;
      s2.wins++;
      s1.losses++;
    } else {
      totalTimeouts++;
      s1.timeouts++;
      s2.timeouts++;
    }

    if ((i + 1) % 200 === 0) {
      console.log(`[${i + 1}/${TOTAL_MATCHES}] Match simulati | P1: ${p1TotalWins} W, P2: ${p2TotalWins} W, Stalli: ${totalTimeouts}`);
    }

  } catch (err) {
    console.error("Match error:", err);
  }
}

const totalTime = ((Date.now() - startTime) / 1000).toFixed(2);
console.log("\n========================================================================");
console.log(`     CLASSIFICA 1.000 PARTITE BILANCIAMENTO ARMONIZZATO (${totalTime}s)     `);
console.log("========================================================================\n");

console.log("Comandante".padEnd(16) + "Match".padEnd(8) + "Vittorie".padEnd(10) + "Sconfitte".padEnd(11) + "Stalli".padEnd(8) + "WinRate".padEnd(10) + "HP Medi");
console.log("-".repeat(72));

const sorted = Object.entries(commanderStats).sort((a, b) => (b[1].wins / b[1].matches) - (a[1].wins / a[1].matches));
sorted.forEach(([comm, s]) => {
  const winRate = ((s.wins / s.matches) * 100).toFixed(1) + '%';
  const avgHp = (s.finalRemainingHpSum / s.matches).toFixed(1);
  console.log(
    comm.padEnd(16) +
    String(s.matches).padEnd(8) +
    String(s.wins).padEnd(10) +
    String(s.losses).padEnd(11) +
    String(s.timeouts).padEnd(8) +
    winRate.padEnd(10) +
    avgHp
  );
});
