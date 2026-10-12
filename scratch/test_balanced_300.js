const fs = require('fs');
const vm = require('vm');

const html = fs.readFileSync('index.html', 'utf8');
const scriptStart = html.indexOf('<script>');
const scriptEnd = html.lastIndexOf('</script>');
const jsCode = html.substring(scriptStart + '<script>'.length, scriptEnd);

function createMockEnvironment() {
  const domMock = {
    document: {
      querySelector: () => ({ classList: { add: () => {}, remove: () => {}, contains: () => false }, style: { setProperty: () => {} }, appendChild: () => {}, innerHTML: '', textContent: '', dataset: {}, setAttribute: () => {}, removeAttribute: () => {}, querySelector: () => null, querySelectorAll: () => [], getBoundingClientRect: () => ({ left: 0, top: 0, width: 50, height: 50 }) }),
      querySelectorAll: () => [],
      getElementById: () => ({ style: { setProperty: () => {} }, innerHTML: '', textContent: '', dataset: {}, addEventListener: () => {}, appendChild: () => {}, setAttribute: () => {}, removeAttribute: () => {}, classList: { add: () => {}, remove: () => {}, contains: () => false }, querySelector: () => null }),
      createElement: () => ({ classList: { add: () => {}, remove: () => {} }, appendChild: () => {}, innerHTML: '', textContent: '', style: { setProperty: () => {} }, dataset: {}, setAttribute: () => {}, removeAttribute: () => {} }),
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
    AudioContext: class { createOscillator() { return { type: '', frequency: { setValueAtTime: () => {}, linearRampToValueAtTime: () => {}, exponentialRampToValueAtTime: () => {} }, connect: () => {}, start: () => {}, stop: () => {} }; } createGain() { return { gain: { setValueAtTime: () => {}, exponentialRampToValueAtTime: () => {} }, connect: () => {} }; } }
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

const TOTAL_MATCHES = 300;
const matchSchedule = [];

for (let i = 0; i < TOTAL_MATCHES; i++) {
  const p1 = COMMANDER_KEYS[i % COMMANDER_KEYS.length];
  const offset = Math.floor(i / COMMANDER_KEYS.length) % (COMMANDER_KEYS.length - 1) + 1;
  const p2Idx = (COMMANDER_KEYS.indexOf(p1) + offset) % COMMANDER_KEYS.length;
  const p2 = COMMANDER_KEYS[p2Idx];
  matchSchedule.push({ matchId: i + 1, p1, p2 });
}

console.log("========================================================================");
console.log("         TESTING BALANCED COMMANDER TUNING (300 MATCHES)                ");
console.log("========================================================================\n");

const commanderStats = {};
COMMANDER_KEYS.forEach(k => {
  commanderStats[k] = {
    matches: 0, wins: 0, losses: 0, timeouts: 0,
    p1Wins: 0, p2Wins: 0, ritesUsed: 0, totalDamageDealt: 0, finalRemainingHpSum: 0
  };
});

let p1TotalWins = 0;
let p2TotalWins = 0;
let totalTimeouts = 0;
const startTime = Date.now();

for (let i = 0; i < matchSchedule.length; i++) {
  const m = matchSchedule[i];
  const { context } = createMockEnvironment();

  const res = vm.runInContext(`
    (() => {
      // APPLICA IL BILANCIAMENTO DEI COMANDANTI
      // 1. Malakor: ATT 2 -> 3, HP 35 -> 38, RiteCost 8 -> 6
      COMMANDERS['malakor'].att = 3;
      COMMANDERS['malakor'].hp = 38;
      COMMANDERS['malakor'].riteCost = 6;
      COMMANDERS['malakor'].bloodCost = 6;

      // 2. Morbida: HP 32 -> 34, RiteCost 8 -> 7
      COMMANDERS['morbida'].hp = 34;
      COMMANDERS['morbida'].riteCost = 7;
      COMMANDERS['morbida'].bloodCost = 7;

      // 3. Valeria: HP 42 -> 39 (riequilibrio per ridurre timeout eccessivi)
      COMMANDERS['valeria'].hp = 39;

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
        p1: { name: p1CommData.name, commander: p1CommData, hp: p1CommData.hp, mana: 1, maxMana: 1, blood: 0, actions: 2, altarDeployedThisTurn: false, deck: [...deck1], initialDeck: [...deck1], hand: [], graveyard: [] },
        p2: { name: p2CommData.name, commander: p2CommData, hp: p2CommData.hp, mana: 1, maxMana: 1, blood: 0, actions: 2, altarDeployedThisTurn: false, deck: [...deck2], initialDeck: [...deck2], hand: [], graveyard: [] },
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
        owner: 'p1', type: 'commander', cardId: p1CommData.id, name: p1CommData.name,
        hp: p1CommData.hp, att: p1CommData.att, move: p1CommData.move, range: 1,
        glyph: p1CommData.glyph, rarity: 'legendary', riteDesc: p1CommData.riteDesc,
        riteCost: p1CommData.riteCost, archetype: p1CommData.archetype, exhausted: false
      };

      battleState.grid[59] = {
        owner: 'p2', type: 'commander', cardId: p2CommData.id, name: p2CommData.name,
        hp: p2CommData.hp, att: p2CommData.att, move: p2CommData.move, range: 1,
        glyph: p2CommData.glyph, rarity: 'legendary', riteDesc: p2CommData.riteDesc,
        riteCost: p2CommData.riteCost, archetype: p2CommData.archetype, exhausted: false
      };

      for (let i = 0; i < 4; i++) { drawCard('p1'); drawCard('p2'); }

      let roundsPlayed = 0;
      let ritesUsed = 0;
      let spellsCast = 0;
      let attacksExecuted = 0;

      function runAutonomousTurn(role) {
        if (battleState.isGameOver) return;
        const opp = (role === 'p1') ? 'p2' : 'p1';

        battleState.turn = role;
        battleState.turnPhase = 1;

        // Schiera Altare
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
              getAdjs(src).forEach(adj => { if (!battleState.grid[adj]) freeCells.push(adj); });
            });
            if (freeCells.length > 0) {
              const targetCell = freeCells[0];
              battleState[role].mana -= card.cost;
              battleState[role].hand.splice(altarIdx, 1);
              battleState[role].altarDeployedThisTurn = true;
              battleState.grid[targetCell] = {
                owner: role, type: 'altar', cardId: card.id, name: card.name,
                hp: card.hp || 5, att: 0, move: 'none', range: 0, glyph: card.glyph || '🏛️',
                desc: card.desc, rarity: card.rarity || 'common', exhausted: false
              };
              recalculatePlayerMaxMana(role);
            }
          }
        }

        // Schiera Truppe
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
              getAdjs(src).forEach(adj => { if (!battleState.grid[adj]) freeCells.push(adj); });
            });
            if (freeCells.length > 0) {
              const targetCell = freeCells[0];
              battleState[role].mana -= card.cost;
              battleState[role].hand.splice(uIdx, 1);
              battleState.grid[targetCell] = {
                owner: role, type: 'unit', cardId: card.id, name: card.name,
                hp: card.hp, att: card.att, move: card.move || 'orth', range: card.range || 1,
                glyph: card.glyph, desc: card.desc, rarity: card.rarity || 'common',
                exhausted: !card.slancio
              };
              unitPlayed = true;
            }
          }
        }

        // Lancia Magie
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
            else if (arch === 'ally_unit') targetIdx = battleState.grid.findIndex(p => p && p.owner === role && p.type === 'unit') || commIdx;
            else if (arch === 'ally_altar') targetIdx = battleState.grid.findIndex(p => p && p.owner === role && (p.type === 'altar' || p.type === 'wall'));
            else if (arch === 'sacrifice_ally') targetIdx = battleState.grid.findIndex(p => p && p.owner === role && p.type !== 'commander');
            else if (arch === 'enemy_altar') targetIdx = battleState.grid.findIndex(p => p && p.owner === opp && (p.type === 'altar' || p.type === 'wall'));
            else if (arch === 'enemy_unit') targetIdx = battleState.grid.findIndex(p => p && p.owner === opp && p.type === 'unit') || oppCommIdx;
            else if (arch === 'free_cell') {
              if (commIdx !== -1) {
                const free = getAdjs(commIdx).find(adj => !battleState.grid[adj]);
                if (free !== undefined) targetIdx = free;
              }
            } else targetIdx = oppCommIdx;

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

        // Rito Supremo Comandante
        const comm = battleState[role].commander;
        if (comm && battleState[role].blood >= comm.riteCost && !battleState[role].riteUsedThisTurn && battleState[role].actions >= 1) {
          try {
            executeRiteAction(role, false);
            ritesUsed++;
          } catch (e) {}
        }

        // Azioni Tattiche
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

          for (const item of readyUnits) {
            const valid = getValidMoves(item.idx, item.piece);
            if (valid.attacks && valid.attacks.length > 0) {
              executeAttackAction(item.idx, valid.attacks[0], role, false);
              attacksExecuted++;
              actionTaken = true;
              actions--;
              break;
            }
          }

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
                executeMoveAction(item.idx, valid.moves[0], role, false);
                actionTaken = true;
                actions--;
                break;
              }
            }
          }

          if (!actionTaken) break;
        }

        handleTurnEndFor(role);
        checkWin();
      }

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
        winner,
        p1FinalHp: battleState.p1.hp,
        p2FinalHp: battleState.p2.hp
      };
    })()
  `, context);

  commanderStats[m.p1].matches++;
  commanderStats[m.p2].matches++;

  if (res.winner === 'p1') {
    p1TotalWins++;
    commanderStats[m.p1].wins++;
    commanderStats[m.p2].losses++;
  } else if (res.winner === 'p2') {
    p2TotalWins++;
    commanderStats[m.p2].wins++;
    commanderStats[m.p1].losses++;
  } else {
    totalTimeouts++;
    commanderStats[m.p1].timeouts++;
    commanderStats[m.p2].timeouts++;
  }
}

const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
console.log(`Simulation finished in ${elapsed}s!\n`);

const balanceSummary = Object.entries(commanderStats).map(([key, data]) => {
  const decisiveMatches = data.wins + data.losses;
  const winRateDecisive = decisiveMatches > 0 ? ((data.wins / decisiveMatches) * 100).toFixed(1) + '%' : 'N/A';
  const overallWinRate = ((data.wins / data.matches) * 100).toFixed(1) + '%';
  return {
    commander: key,
    matches: data.matches,
    wins: data.wins,
    losses: data.losses,
    timeouts: data.timeouts,
    winRateDecisive,
    overallWinRate
  };
});

balanceSummary.sort((a, b) => b.wins - a.wins);
console.table(balanceSummary);
