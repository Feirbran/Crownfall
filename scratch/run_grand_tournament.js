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
        style: {},
        appendChild: () => {},
        innerHTML: '',
        textContent: '',
        dataset: {},
        setAttribute: () => {},
        removeAttribute: () => {},
        querySelector: () => ({ classList: { add: () => {}, remove: () => {}, contains: () => false }, style: {}, setAttribute: () => {} }),
        querySelectorAll: () => [],
        getBoundingClientRect: () => ({ left: 0, top: 0, width: 50, height: 50 })
      }),
      querySelectorAll: () => [],
      getElementById: () => ({
        style: {},
        innerHTML: '',
        textContent: '',
        dataset: {},
        addEventListener: () => {},
        appendChild: () => {},
        setAttribute: () => {},
        removeAttribute: () => {},
        classList: { add: () => {}, remove: () => {}, contains: () => false },
        querySelector: () => ({ classList: { add: () => {}, remove: () => {}, contains: () => false }, style: {}, setAttribute: () => {} })
      }),
      createElement: () => ({
        classList: { add: () => {}, remove: () => {} },
        appendChild: () => {},
        innerHTML: '',
        textContent: '',
        style: {},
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

// 25 Matchups covering all commanders and factions
const matchups = [
  // Round-Robin diverse pairings
  { p1: 'valeria', p2: 'morbida', name: 'Match 1: Valeria (Ferro) vs Morbida (Ceneri)' },
  { p1: 'kaelen', p2: 'ignis', name: 'Match 2: Kaelen (Marea) vs Ignis (Forgia)' },
  { p1: 'garek', p2: 'malakor', name: 'Match 3: Garek (Ferro) vs Malakor (Ceneri)' },
  { p1: 'aurelius', p2: 'vulkan', name: 'Match 4: Aurelius (Silenzio) vs Vulkan (Forgia)' },
  { p1: 'vespera', p2: 'justiciar_kael', name: 'Match 5: Vespera (Marea) vs Justiciar Kael (Silenzio)' },
  { p1: 'valeria', p2: 'vulkan', name: 'Match 6: Valeria (Ferro) vs Vulkan (Forgia)' },
  { p1: 'malakor', p2: 'kaelen', name: 'Match 7: Malakor (Ceneri) vs Kaelen (Marea)' },
  { p1: 'ignis', p2: 'aurelius', name: 'Match 8: Ignis (Forgia) vs Aurelius (Silenzio)' },
  { p1: 'morbida', p2: 'vespera', name: 'Match 9: Morbida (Ceneri) vs Vespera (Marea)' },
  { p1: 'justiciar_kael', p2: 'garek', name: 'Match 10: Justiciar Kael (Silenzio) vs Garek (Ferro)' },
  { p1: 'vulkan', p2: 'malakor', name: 'Match 11: Vulkan (Forgia) vs Malakor (Ceneri)' },
  { p1: 'aurelius', p2: 'valeria', name: 'Match 12: Aurelius (Silenzio) vs Valeria (Ferro)' },
  { p1: 'kaelen', p2: 'morbida', name: 'Match 13: Kaelen (Marea) vs Morbida (Ceneri)' },
  { p1: 'garek', p2: 'ignis', name: 'Match 14: Garek (Ferro) vs Ignis (Forgia)' },
  { p1: 'vespera', p2: 'vulkan', name: 'Match 15: Vespera (Marea) vs Vulkan (Forgia)' },
  { p1: 'justiciar_kael', p2: 'valeria', name: 'Match 16: Justiciar Kael (Silenzio) vs Valeria (Ferro)' },
  { p1: 'malakor', p2: 'aurelius', name: 'Match 17: Malakor (Ceneri) vs Aurelius (Silenzio)' },
  { p1: 'ignis', p2: 'vespera', name: 'Match 18: Ignis (Forgia) vs Vespera (Marea)' },
  { p1: 'morbida', p2: 'garek', name: 'Match 19: Morbida (Ceneri) vs Garek (Ferro)' },
  { p1: 'kaelen', p2: 'vulkan', name: 'Match 20: Kaelen (Marea) vs Vulkan (Forgia)' },
  { p1: 'valeria', p2: 'kaelen', name: 'Match 21: Valeria (Ferro) vs Kaelen (Marea)' },
  { p1: 'garek', p2: 'vespera', name: 'Match 22: Garek (Ferro) vs Vespera (Marea)' },
  { p1: 'malakor', p2: 'ignis', name: 'Match 23: Malakor (Ceneri) vs Ignis (Forgia)' },
  { p1: 'morbida', p2: 'aurelius', name: 'Match 24: Morbida (Ceneri) vs Aurelius (Silenzio)' },
  { p1: 'justiciar_kael', p2: 'vulkan', name: 'Match 25: Justiciar Kael (Silenzio) vs Vulkan (Forgia)' }
];

console.log("========================================================================");
console.log("         CROWNFALL GRAND TOURNAMENT PLAYTEST (25 MATCHES)               ");
console.log("========================================================================\n");

const grandReport = [];

matchups.forEach((m, idx) => {
  const matchNum = idx + 1;
  process.stdout.write(`[Match ${matchNum}/25] ${m.name}... `);
  const { context } = createMockEnvironment();

  try {
    const res = vm.runInContext(`
      (() => {
        const p1CommData = COMMANDERS['${m.p1}'];
        const p2CommData = COMMANDERS['${m.p2}'];

        // Crea deck tematici basati sulle fazioni
        function buildFactionDeck(comm) {
          const fac = comm.faction;
          const facCards = Object.values(CARDS_DB).filter(c => c.faction === fac);
          const neutralCards = Object.values(CARDS_DB).filter(c => c.faction === 'Neutral');
          
          const altars = facCards.filter(c => c.type === 'altar').concat(neutralCards.filter(c => c.type === 'altar'));
          const units = facCards.filter(c => c.type === 'unit').concat(neutralCards.filter(c => c.type === 'unit'));
          const spells = facCards.filter(c => c.type === 'spell' || c.type === 'reaction').concat(neutralCards.filter(c => c.type === 'spell'));

          const deck = [];
          // 4 Altari
          for (let i = 0; i < 4; i++) {
            deck.push((altars[i % altars.length] || { id: 'altar_base' }).name);
          }
          // 12 Unità
          for (let i = 0; i < 12; i++) {
            deck.push((units[i % units.length] || { id: 'Fante Corazzato' }).name);
          }
          // 8 Sortilegi
          for (let i = 0; i < 8; i++) {
            deck.push((spells[i % spells.length] || { id: 'Giuramento Ancestrale' }).name);
          }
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

        // Pescata iniziale di 4 carte
        for (let i = 0; i < 4; i++) { drawCard('p1'); drawCard('p2'); }

        let roundsPlayed = 0;
        let turnsPlayed = 0;
        let ritesUsed = 0;
        let spellsCast = 0;
        let unitsDeployed = 0;
        let altarsDeployed = 0;
        let attacksExecuted = 0;
        let unitsDefeatedCount = 0;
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

          // Fase 1: Mantenimento & Schieramento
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
                altarsDeployed++;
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
                unitsDeployed++;
              }
            }
          }

          // 3. Prova a Lanciare Sortilegi da Mano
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
                const allyAltar = battleState.grid.findIndex(p => p && p.owner === role && (p.type === 'altar' || p.type === 'wall'));
                targetIdx = allyAltar;
              } else if (arch === 'sacrifice_ally') {
                const sacTarget = battleState.grid.findIndex(p => p && p.owner === role && p.type !== 'commander');
                targetIdx = sacTarget;
              } else if (arch === 'enemy_altar') {
                const enemyAltar = battleState.grid.findIndex(p => p && p.owner === opp && (p.type === 'altar' || p.type === 'wall'));
                targetIdx = enemyAltar;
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

            // Priorità 1: Attacco
            for (const item of readyUnits) {
              const valid = getValidMoves(item.idx, item.piece);
              if (valid.attacks && valid.attacks.length > 0) {
                const targetIdx = valid.attacks[0];
                const defHpBefore = battleState.grid[targetIdx]?.hp;
                executeAttackAction(item.idx, targetIdx, role, false);
                attacksExecuted++;
                if (!battleState.grid[targetIdx] || battleState.grid[targetIdx].hp <= 0) {
                  unitsDefeatedCount++;
                }
                actionTaken = true;
                actions--;
                break;
              }
            }

            // Priorità 2: Movimento verso il Comandante Nemico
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

          // Fase 3: Conclusione Turno
          handleTurnEndFor(role);
          turnsPlayed++;
          checkWin();
          auditInvariants();
        }

        // Loop di gioco: fino a 20 round massimi
        while (!battleState.isGameOver && roundsPlayed < 20) {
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

        return {
          roundsPlayed,
          turnsPlayed,
          winner: battleState.isGameOver ? (battleState.winner || (p1CommRemaining ? 'p1' : 'p2')) : (p1CommRemaining && !p2CommRemaining ? 'p1' : (!p1CommRemaining && p2CommRemaining ? 'p2' : 'Timeout')),
          p1Hp: battleState.p1.hp,
          p2Hp: battleState.p2.hp,
          p1Blood: battleState.p1.blood,
          p2Blood: battleState.p2.blood,
          p1Graveyard: battleState.p1.graveyard.length,
          p2Graveyard: battleState.p2.graveyard.length,
          ritesUsed,
          spellsCast,
          unitsDeployed,
          altarsDeployed,
          attacksExecuted,
          unitsDefeatedCount,
          activeTerrains: Object.keys(battleState.terrains || {}).length,
          fatalErrors
        };
      })()
    `, context);

    const winnerName = res.winner === 'p1' ? m.p1 : (res.winner === 'p2' ? m.p2 : res.winner);
    console.log(`OK! [Rounds: ${res.roundsPlayed}, Winner: ${winnerName}, Spells: ${res.spellsCast}, Rites: ${res.ritesUsed}, Attacks: ${res.attacksExecuted}, Errors: ${res.fatalErrors.length}]`);
    grandReport.push({
      matchId: matchNum,
      matchup: m.name,
      p1Commander: m.p1,
      p2Commander: m.p2,
      result: res
    });
  } catch (err) {
    console.log(`FAILED! Exception: ${err.message}`);
    grandReport.push({
      matchId: matchNum,
      matchup: m.name,
      error: err.message,
      stack: err.stack
    });
  }
});

console.log("\n========================================================================");
console.log("                  TOURNAMENT SUMMARY REPORT                             ");
console.log("========================================================================");

let totalRounds = 0;
let totalTurns = 0;
let totalSpells = 0;
let totalRites = 0;
let totalAttacks = 0;
let totalErrors = 0;

grandReport.forEach(r => {
  if (r.result) {
    totalRounds += r.result.roundsPlayed;
    totalTurns += r.result.turnsPlayed;
    totalSpells += r.result.spellsCast;
    totalRites += r.result.ritesUsed;
    totalAttacks += r.result.attacksExecuted;
    totalErrors += r.result.fatalErrors.length;
  }
});

console.log(`Total Matches Played: ${grandReport.length}`);
console.log(`Total Rounds: ${totalRounds}`);
console.log(`Total Turns: ${totalTurns}`);
console.log(`Total Attacks: ${totalAttacks}`);
console.log(`Total Spells Cast: ${totalSpells}`);
console.log(`Total Supreme Rites: ${totalRites}`);
console.log(`Total Invariant / Runtime Errors: ${totalErrors}`);

fs.writeFileSync('scratch/grand_tournament_report.json', JSON.stringify(grandReport, null, 2), 'utf8');
console.log("\nFull 25-match results written to scratch/grand_tournament_report.json");
