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
        classList: { add: () => {}, remove: () => {}, contains: () => false },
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
    setTimeout: (fn) => {},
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

console.log("=================================================================");
console.log("       CROWNFALL AI SELF-PLAY TOURNAMENT & SYSTEM AUDIT          ");
console.log("=================================================================\n");

const matchups = [
  { p1Comm: 'valeria', p2Comm: 'morbida', name: 'Match 1: Valeria (Ferro) vs Morbida (Ceneri)' },
  { p1Comm: 'kaelen', p2Comm: 'ignis', name: 'Match 2: Kaelen (Marea) vs Ignis (Forgia)' },
  { p1Comm: 'garek', p2Comm: 'malakor', name: 'Match 3: Garek (Ferro) vs Malakor (Ceneri)' },
  { p1Comm: 'aurelius', p2Comm: 'vulkan', name: 'Match 4: Aurelius (Silenzio) vs Vulkan (Forgia)' },
  { p1Comm: 'vespera', p2Comm: 'justiciar_kael', name: 'Match 5: Vespera (Marea) vs Justiciar Kael (Silenzio)' }
];

const tournamentResults = [];

matchups.forEach((m, mIdx) => {
  console.log(`\n>>> STARTING ${m.name.toUpperCase()} <<<`);
  const { context } = createMockEnvironment();

  const matchStats = vm.runInContext(`
    (() => {
      const p1CommData = COMMANDERS['${m.p1Comm}'];
      const p2CommData = COMMANDERS['${m.p2Comm}'];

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
          deck: shuffleDeck([...defaultBaseDeck]),
          initialDeck: [...defaultBaseDeck],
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
          deck: shuffleDeck([...defaultBaseDeck]),
          initialDeck: [...defaultBaseDeck],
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

      // Piazza i comandanti (Valeria riga 1 d1, avversario riga 8 d8)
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
      let totalDamages = 0;
      let ritesUsed = 0;
      let terrainsCreated = 0;
      let errorsFound = [];

      // Esecutore turno IA autonomo per entrambi i giocatori
      function runAutonomousTurn(role) {
        if (battleState.isGameOver) return;
        const opp = (role === 'p1') ? 'p2' : 'p1';

        // 1. Fase Mantenimento / Deploy
        battleState.turn = role;
        battleState.turnPhase = 1;

        // Schiera Altare se possibile
        const canDeployAltar = !battleState[role].altarDeployedThisTurn;
        if (canDeployAltar) {
          const altarIdx = battleState[role].hand.findIndex(id => CARDS_DB[id] && CARDS_DB[id].type === 'altar' && CARDS_DB[id].cost <= battleState[role].mana);
          if (altarIdx !== -1) {
            const cardId = battleState[role].hand[altarIdx];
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
              battleState[role].mana -= CARDS_DB[cardId].cost;
              battleState[role].hand.splice(altarIdx, 1);
              battleState[role].altarDeployedThisTurn = true;
              battleState.grid[targetCell] = {
                owner: role,
                type: 'altar',
                cardId: cardId,
                name: CARDS_DB[cardId].name,
                hp: CARDS_DB[cardId].hp || 5,
                att: 0,
                move: 'none',
                range: 0,
                glyph: CARDS_DB[cardId].glyph || '🏛️',
                desc: CARDS_DB[cardId].desc,
                rarity: CARDS_DB[cardId].rarity || 'common',
                exhausted: false
              };
              recalculatePlayerMaxMana(role);
            }
          }
        }

        // Schiera Truppa se possibile
        let unitPlayed = true;
        while (unitPlayed && battleState[role].mana > 0) {
          unitPlayed = false;
          const uIdx = battleState[role].hand.findIndex(id => CARDS_DB[id] && CARDS_DB[id].type === 'unit' && CARDS_DB[id].cost <= battleState[role].mana);
          if (uIdx !== -1) {
            const cardId = battleState[role].hand[uIdx];
            const card = CARDS_DB[cardId];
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

        // Prova Rito Supremo se pronto
        const comm = battleState[role].commander;
        if (comm && battleState[role].blood >= comm.riteCost && !battleState[role].riteUsedThisTurn && battleState[role].actions >= 1) {
          executeRiteAction(role, false);
          ritesUsed++;
        }

        // 2. Fase Azioni / Combattimento
        battleState.turnPhase = 2;
        let actions = battleState[role].actions || 2;

        while (actions > 0 && !battleState.isGameOver) {
          // Trova unità pronte
          const readyUnits = [];
          battleState.grid.forEach((p, idx) => {
            if (p && p.owner === role && !p.exhausted && p.type !== 'altar' && p.type !== 'wall') {
              readyUnits.push({ idx, piece: p });
            }
          });

          if (readyUnits.length === 0) break;

          let actionTaken = false;

          // Cerca attacco prioritario
          for (const item of readyUnits) {
            const valid = getValidMoves(item.idx, item.piece);
            if (valid.attacks && valid.attacks.length > 0) {
              const targetIdx = valid.attacks[0];
              executeAttackAction(item.idx, targetIdx, role, false);
              actionTaken = true;
              actions--;
              break;
            }
          }

          // Se nessun attacco, muovi verso il nemico
          if (!actionTaken) {
            for (const item of readyUnits) {
              const valid = getValidMoves(item.idx, item.piece);
              if (valid.moves && valid.moves.length > 0) {
                // Scegli mossa che si avvicina al comandante nemico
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
                const piece = item.piece;
                battleState.grid[dest] = piece;
                battleState.grid[item.idx] = null;
                piece.exhausted = true;
                battleState[role].actions--;
                actions--;
                actionTaken = true;
                break;
              }
            }
          }

          if (!actionTaken) break;
        }

        // 3. Fine Turno
        handleTurnEndFor(role);
        turnsPlayed++;
        checkWin();
      }

      // Loop di gioco: fino a 20 round massimi o vittoria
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

      const terrainsList = Object.entries(battleState.terrains || {}).map(([k, t]) => ({ cell: k, type: t.type, name: t.name }));

      return {
        roundsPlayed,
        turnsPlayed,
        winner: battleState.isGameOver ? (battleState.winner || 'Finished') : 'Timeout 20 rounds',
        p1Hp: battleState.p1.hp,
        p2Hp: battleState.p2.hp,
        p1CommAlive: !!p1CommRemaining,
        p2CommAlive: !!p2CommRemaining,
        p1Blood: battleState.p1.blood,
        p2Blood: battleState.p2.blood,
        ritesUsed,
        terrainsActive: terrainsList.length,
        terrainsList
      };
    })()
  `, context);

  tournamentResults.push({ matchup: m.name, stats: matchStats });
  console.log(`Esito: Winner=${matchStats.winner} | Round=${matchStats.roundsPlayed} | P1 HP=${matchStats.p1Hp} | P2 HP=${matchStats.p2Hp} | Riti Usati=${matchStats.ritesUsed} | Terreni Attivi=${matchStats.terrainsActive}`);
});

console.log("\n=================================================================");
console.log("                TOURNAMENT PLAYTEST SUMMARY                      ");
console.log("=================================================================");
tournamentResults.forEach(r => {
  console.log(`- ${r.matchup}: Winner -> [${r.stats.winner}] in ${r.stats.roundsPlayed} rounds (P1 HP: ${r.stats.p1Hp}, P2 HP: ${r.stats.p2Hp}, Terrains: ${r.stats.terrainsActive})`);
});

fs.writeFileSync('scratch/tournament_playtest_report.json', JSON.stringify(tournamentResults, null, 2), 'utf8');
console.log("\nSaved full simulation report to scratch/tournament_playtest_report.json");
