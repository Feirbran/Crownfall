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
    console: { log: console.log, error: console.error, warn: () => {} },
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

const { context } = createMockEnvironment();

vm.runInContext(`
  (() => {
    isP2P = true; // Imposta la variabile globale per evitare doppio runAI per P2
    const p1CommData = COMMANDERS['valeria'];
    const p2CommData = COMMANDERS['ignis'];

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

    for (let k = 0; k < 4; k++) { drawCard('p1'); drawCard('p2'); }

    // Simula 3 round con esecuzione simmetrica
    function runSimTurn(role) {
      const opp = role === 'p1' ? 'p2' : 'p1';
      // Schiera altare
      if (!battleState[role].altarDeployedThisTurn) {
        const aIdx = battleState[role].hand.findIndex(n => CARDS_DB[n] && CARDS_DB[n].type === 'altar' && CARDS_DB[n].cost <= battleState[role].mana);
        if (aIdx !== -1) {
          const c = CARDS_DB[battleState[role].hand[aIdx]];
          const srcs = [];
          battleState.grid.forEach((p, i) => { if (p && p.owner === role) srcs.push(i); });
          const frees = [];
          srcs.forEach(s => getAdjs(s).forEach(a => { if (!battleState.grid[a]) frees.push(a); }));
          if (frees.length > 0) {
            battleState[role].mana -= c.cost;
            battleState[role].hand.splice(aIdx, 1);
            battleState[role].altarDeployedThisTurn = true;
            battleState.grid[frees[0]] = { owner: role, type: 'altar', name: c.name, hp: c.hp || 5, att: 0, exhausted: false };
            recalculatePlayerMaxMana(role);
          }
        }
      }
      // Schiera truppa
      const uIdx = battleState[role].hand.findIndex(n => CARDS_DB[n] && CARDS_DB[n].type === 'unit' && CARDS_DB[n].cost <= battleState[role].mana);
      if (uIdx !== -1) {
        const c = CARDS_DB[battleState[role].hand[uIdx]];
        const srcs = [];
        battleState.grid.forEach((p, i) => { if (p && p.owner === role) srcs.push(i); });
        const frees = [];
        srcs.forEach(s => getAdjs(s).forEach(a => { if (!battleState.grid[a]) frees.push(a); }));
        if (frees.length > 0) {
          battleState[role].mana -= c.cost;
          battleState[role].hand.splice(uIdx, 1);
          battleState.grid[frees[0]] = { owner: role, type: 'unit', name: c.name, hp: c.hp, att: c.att, exhausted: !c.slancio };
        }
      }
    }

    for (let round = 1; round <= 3; round++) {
      console.log("\\n=== ROUND " + round + " ===");
      startTurnFor('p1');
      runSimTurn('p1');
      const p1Units = [];
      battleState.grid.forEach((p, idx) => { if (p && p.owner === 'p1') p1Units.push({ idx, name: p.name }); });
      console.log("P1 Units:", p1Units);

      startTurnFor('p2');
      runSimTurn('p2');
      const p2Units = [];
      battleState.grid.forEach((p, idx) => { if (p && p.owner === 'p2') p2Units.push({ idx, name: p.name }); });
      console.log("P2 Units:", p2Units);
    }
  })()
`, context);
