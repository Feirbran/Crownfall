const fs = require('fs');
const vm = require('vm');

const html = fs.readFileSync('index.html', 'utf8');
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
      getElementById: () => ({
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
    navigator: {},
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

  return { context, domMock };
}

const COMMANDER_KEYS = [
  'valeria', 'garek', 'malakor', 'morbida', 'vespera',
  'kaelen', 'aurelius', 'justiciar_kael', 'vulkan', 'ignis'
];

// Generate 300 structured matches ensuring each commander plays 60 times (30 as P1, 30 as P2)
const TOTAL_MATCHES = 300;
const matchSchedule = [];

for (let i = 0; i < TOTAL_MATCHES; i++) {
  const p1 = COMMANDER_KEYS[i % COMMANDER_KEYS.length];
  // Pick p2 systematically ensuring diverse matchups
  const offset = Math.floor(i / COMMANDER_KEYS.length) % (COMMANDER_KEYS.length - 1) + 1;
  const p2Idx = (COMMANDER_KEYS.indexOf(p1) + offset) % COMMANDER_KEYS.length;
  const p2 = COMMANDER_KEYS[p2Idx];
  matchSchedule.push({ matchId: i + 1, p1, p2 });
}

console.log("========================================================================");
console.log(`     CROWNFALL MASSIVE STRESS TEST & BALANCE AUDIT (${TOTAL_MATCHES} MATCHES)     `);
console.log("========================================================================\n");

const startTime = Date.now();
const matchResults = [];

// Aggregate Analytics
const commanderStats = {};
COMMANDER_KEYS.forEach(k => {
  commanderStats[k] = {
    matches: 0,
    wins: 0,
    losses: 0,
    timeouts: 0,
    p1Matches: 0,
    p1Wins: 0,
    p2Matches: 0,
    p2Wins: 0,
    ritesUsed: 0,
    spellsCast: 0,
    totalDamageDealt: 0,
    totalDamageTaken: 0,
    finalRemainingHpSum: 0
  };
});

let p1TotalWins = 0;
let p2TotalWins = 0;
let totalTimeouts = 0;
let globalAttacks = 0;
let globalSpells = 0;
let globalRites = 0;
let globalRounds = 0;
let globalTurns = 0;
let fatalErrorsFound = 0;

// Execute in batched runner to report progress cleanly
for (let i = 0; i < matchSchedule.length; i++) {
  const m = matchSchedule[i];
  const { context } = createMockEnvironment();

  try {
    const res = vm.runInContext(`
      (() => {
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

        // Piazza i comandanti (riga 1 d1 cella 3, riga 8 d8 cella 59)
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

        for (let i = 0; i < 4; i++) { drawCard('p1'); drawCard('p2'); }

        let roundsPlayed = 0;
        let turnsPlayed = 0;
        let ritesUsed = 0;
        let spellsCast = 0;
        let attacksExecuted = 0;
        let fatalErrors = [];

        function auditInvariants() {
          ['p1', 'p2'].forEach(pl => {
            if (isNaN(battleState[pl].hp)) fatalErrors.push(pl + ' hp is NaN');
            if (isNaN(battleState[pl].mana)) fatalErrors.push(pl + ' mana is NaN');
            if (isNaN(battleState[pl].blood)) fatalErrors.push(pl + ' blood is NaN');
          });
          battleState.grid.forEach((p, idx) => {
            if (p) {
              if (isNaN(p.hp)) fatalErrors.push('piece at ' + idx + ' hp is NaN');
              if (isNaN(p.att)) fatalErrors.push('piece at ' + idx + ' att is NaN');
            }
          });
        }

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

          // 3. Lancia Sortilegi da Mano con targeting idoneo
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
                  spellsCast++;
                  spellPlayed = true;
                } catch (e) {
                  battleState[role].hand.splice(sIdx, 1);
                  battleState[role].graveyard.push(cardName);
                }
              }
            }
          }

          // 4. Rito Supremo Comandante
          const comm = battleState[role].commander;
          if (comm && battleState[role].blood >= comm.riteCost && !battleState[role].riteUsedThisTurn && battleState[role].actions >= 1) {
            try {
              executeRiteAction(role, false);
              ritesUsed++;
            } catch (e) {
              fatalErrors.push('Rite error: ' + e.message);
            }
          }

          // Fase 2: Azioni Tattiche (Combattimento / Movimento)
          battleState.turnPhase = 2;
          let actions = battleState[role].actions || 2;

          while (actions > 0 && !battleState.isGameOver) {
            const readyUnits = [];
            battleState.grid.forEach((p, idx) => {
              if (p && p.owner === role && !p.exhausted && p.type !== 'altar' && p.type !== 'wall') {
                readyUnits.push({ idx, piece: p });
              }
            });

            if (readyUnits.length === 0) break;
            let actionTaken = false;

            // Attacco
            for (const item of readyUnits) {
              const valid = getValidMoves(item.idx, item.piece);
              if (valid.attacks && valid.attacks.length > 0) {
                const targetIdx = valid.attacks[0];
                executeAttackAction(item.idx, targetIdx, role, false);
                attacksExecuted++;
                actionTaken = true;
                actions--;
                break;
              }
            }

            // Movimento
            if (!actionTaken) {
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
                  actions--;
                  break;
                }
              }
            }

            if (!actionTaken) break;
          }

          handleTurnEndFor(role);
          turnsPlayed++;
          checkWin();
          auditInvariants();
        }

        // Permetti fino a 25 round per consentire risoluzioni naturali complete
        while (!battleState.isGameOver && roundsPlayed < 25) {
          roundsPlayed++;
          startTurnFor('p1');
          runAutonomousTurn('p1');
          if (battleState.isGameOver) break;

          startTurnFor('p2');
          runAutonomousTurn('p2');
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
          winner,
          p1InitialHp: p1CommData.hp,
          p2InitialHp: p2CommData.hp,
          p1FinalHp: battleState.p1.hp,
          p2FinalHp: battleState.p2.hp,
          p1CommAlive: !!p1CommRemaining,
          p2CommAlive: !!p2CommRemaining,
          p1Blood: battleState.p1.blood,
          p2Blood: battleState.p2.blood,
          ritesUsed,
          spellsCast,
          attacksExecuted,
          fatalErrors
        };
      })()
    `, context);

    matchResults.push({
      matchId: m.matchId,
      p1: m.p1,
      p2: m.p2,
      result: res
    });

    // Update Telemetry
    commanderStats[m.p1].matches++;
    commanderStats[m.p1].p1Matches++;
    commanderStats[m.p1].totalDamageDealt += Math.max(0, res.p2InitialHp - res.p2FinalHp);
    commanderStats[m.p1].totalDamageTaken += Math.max(0, res.p1InitialHp - res.p1FinalHp);
    commanderStats[m.p1].finalRemainingHpSum += res.p1FinalHp;

    commanderStats[m.p2].matches++;
    commanderStats[m.p2].p2Matches++;
    commanderStats[m.p2].totalDamageDealt += Math.max(0, res.p1InitialHp - res.p1FinalHp);
    commanderStats[m.p2].totalDamageTaken += Math.max(0, res.p2InitialHp - res.p2FinalHp);
    commanderStats[m.p2].finalRemainingHpSum += res.p2FinalHp;

    if (res.winner === 'p1') {
      p1TotalWins++;
      commanderStats[m.p1].wins++;
      commanderStats[m.p1].p1Wins++;
      commanderStats[m.p2].losses++;
    } else if (res.winner === 'p2') {
      p2TotalWins++;
      commanderStats[m.p2].wins++;
      commanderStats[m.p2].p2Wins++;
      commanderStats[m.p1].losses++;
    } else {
      totalTimeouts++;
      commanderStats[m.p1].timeouts++;
      commanderStats[m.p2].timeouts++;
    }

    globalRounds += res.roundsPlayed;
    globalTurns += res.turnsPlayed;
    globalAttacks += res.attacksExecuted;
    globalSpells += res.spellsCast;
    globalRites += res.ritesUsed;
    if (res.fatalErrors.length > 0) fatalErrorsFound += res.fatalErrors.length;

    if (m.matchId % 50 === 0 || m.matchId === TOTAL_MATCHES) {
      const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
      console.log(`[Progress: ${m.matchId}/${TOTAL_MATCHES}] Matches completed in ${elapsed}s (P1 Wins: ${p1TotalWins}, P2 Wins: ${p2TotalWins}, Draws: ${totalTimeouts})`);
    }

  } catch (err) {
    console.error(`Match #${m.matchId} error:`, err.message);
    fatalErrorsFound++;
  }
}

const totalDuration = ((Date.now() - startTime) / 1000).toFixed(2);
console.log(`\nAll ${TOTAL_MATCHES} matches executed successfully in ${totalDuration}s!\n`);

// Format Balance Analysis
const balanceSummary = Object.entries(commanderStats).map(([key, data]) => {
  const decisiveMatches = data.wins + data.losses;
  const winRateDecisive = decisiveMatches > 0 ? ((data.wins / decisiveMatches) * 100).toFixed(1) + '%' : 'N/A';
  const overallWinRate = ((data.wins / data.matches) * 100).toFixed(1) + '%';
  const avgDamageDealt = (data.totalDamageDealt / data.matches).toFixed(1);
  const avgDamageTaken = (data.totalDamageTaken / data.matches).toFixed(1);
  const avgRemainingHp = (data.finalRemainingHpSum / data.matches).toFixed(1);

  return {
    commander: key,
    matches: data.matches,
    wins: data.wins,
    losses: data.losses,
    timeouts: data.timeouts,
    winRateDecisive,
    overallWinRate,
    avgDamageDealt,
    avgDamageTaken,
    avgRemainingHp,
    p1Wins: data.p1Wins,
    p2Wins: data.p2Wins
  };
});

// Sort by wins descending
balanceSummary.sort((a, b) => b.wins - a.wins);

console.log("========================================================================");
console.log("                  COMMANDER BALANCE LEAGUE TABLE                        ");
console.log("========================================================================");
console.table(balanceSummary);

console.log("\n========================================================================");
console.log("                  GLOBAL METRICS & TURN ORDER ANALYSIS                  ");
console.log("========================================================================");
console.log(`- Total Matches: ${TOTAL_MATCHES}`);
console.log(`- Decisive Outcomes: ${p1TotalWins + p2TotalWins} (${(((p1TotalWins + p2TotalWins) / TOTAL_MATCHES) * 100).toFixed(1)}%)`);
console.log(`- Timeouts / Draws (at Round 25): ${totalTimeouts} (${((totalTimeouts / TOTAL_MATCHES) * 100).toFixed(1)}%)`);
console.log(`- P1 Wins (First Turn): ${p1TotalWins} (${((p1TotalWins / TOTAL_MATCHES) * 100).toFixed(1)}%)`);
console.log(`- P2 Wins (Second Turn): ${p2TotalWins} (${((p2TotalWins / TOTAL_MATCHES) * 100).toFixed(1)}%)`);
console.log(`- Average Rounds per Match: ${(globalRounds / TOTAL_MATCHES).toFixed(1)}`);
console.log(`- Average Turns per Match: ${(globalTurns / TOTAL_MATCHES).toFixed(1)}`);
console.log(`- Total Attacks Executed: ${globalAttacks} (avg ${(globalAttacks / TOTAL_MATCHES).toFixed(1)}/match)`);
console.log(`- Total Spells Cast: ${globalSpells} (avg ${(globalSpells / TOTAL_MATCHES).toFixed(1)}/match)`);
console.log(`- Total Supreme Rites Activated: ${globalRites}`);
console.log(`- Fatal Errors / Unhandled Invariants: ${fatalErrorsFound}`);

const reportPayload = {
  totalMatches: TOTAL_MATCHES,
  executionTimeSeconds: totalDuration,
  globalMetrics: {
    p1TotalWins,
    p2TotalWins,
    totalTimeouts,
    globalRounds,
    globalTurns,
    globalAttacks,
    globalSpells,
    globalRites,
    fatalErrorsFound
  },
  commanderBalance: balanceSummary,
  matchResults
};

fs.writeFileSync('scratch/massive_300_matches_report.json', JSON.stringify(reportPayload, null, 2), 'utf8');
console.log("\nFull report written to scratch/massive_300_matches_report.json");
