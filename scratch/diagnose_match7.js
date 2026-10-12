const fs = require('fs');
const vm = require('vm');

const html = fs.readFileSync('index.html', 'utf8');
const scriptStart = html.indexOf('<script>');
const scriptEnd = html.lastIndexOf('</script>');
const jsCode = html.substring(scriptStart + '<script>'.length, scriptEnd);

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
  console: console,
  alert: (msg) => { console.log('[ALERT]:', msg); },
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

vm.runInContext(`
  const p1CommData = COMMANDERS['malakor'];
  const p2CommData = COMMANDERS['kaelen'];

  function buildFactionDeck(comm) {
    const fac = comm.faction;
    const facCards = Object.values(CARDS_DB).filter(c => c.faction === fac);
    const neutralCards = Object.values(CARDS_DB).filter(c => c.faction === 'Neutral');
    
    const altars = facCards.filter(c => c.type === 'altar').concat(neutralCards.filter(c => c.type === 'altar'));
    const units = facCards.filter(c => c.type === 'unit').concat(neutralCards.filter(c => c.type === 'unit'));
    const spells = facCards.filter(c => c.type === 'spell' || c.type === 'reaction').concat(neutralCards.filter(c => c.type === 'spell'));

    const deck = [];
    for (let i = 0; i < 4; i++) deck.push((altars[i % altars.length] || { id: 'altar_base' }).name);
    for (let i = 0; i < 12; i++) deck.push((units[i % units.length] || { id: 'Fante Corazzato' }).name);
    for (let i = 0; i < 8; i++) deck.push((spells[i % spells.length] || { id: 'Giuramento Ancestrale' }).name);
    return deck;
  }

  const deck1 = buildFactionDeck(p1CommData);
  const deck2 = buildFactionDeck(p2CommData);
  console.log('Malakor deck spells:', deck1.filter(n => CARDS_DB[n]?.type === 'spell' || CARDS_DB[n]?.type === 'reaction'));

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

  battleState.grid[3] = { owner: 'p1', type: 'commander', cardId: p1CommData.id, name: p1CommData.name, hp: p1CommData.hp, att: p1CommData.att, move: p1CommData.move, range: 1, glyph: p1CommData.glyph, rarity: 'legendary', riteDesc: p1CommData.riteDesc, riteCost: p1CommData.riteCost, archetype: p1CommData.archetype, exhausted: false };
  battleState.grid[59] = { owner: 'p2', type: 'commander', cardId: p2CommData.id, name: p2CommData.name, hp: p2CommData.hp, att: p2CommData.att, move: p2CommData.move, range: 1, glyph: p2CommData.glyph, rarity: 'legendary', riteDesc: p2CommData.riteDesc, riteCost: p2CommData.riteCost, archetype: p2CommData.archetype, exhausted: false };

  for (let i = 0; i < 4; i++) { drawCard('p1'); drawCard('p2'); }
  console.log('P1 Hand:', battleState.p1.hand);

  startTurnFor('p1');
  console.log('After startTurnFor P1: isGameOver=', battleState.isGameOver);

  const sIdx = battleState.p1.hand.findIndex(name => {
    const c = CARDS_DB[name];
    return c && (c.type === 'spell' || c.type === 'reaction') && c.cost <= battleState.p1.mana;
  });
  console.log('Found playable spell index:', sIdx, sIdx !== -1 ? battleState.p1.hand[sIdx] : 'None');

  if (sIdx !== -1) {
    const spellName = battleState.p1.hand[sIdx];
    console.log('Attempting to execute spell:', spellName, 'on target 59 (opp commander)');
    executeSpellAction(59, spellName, 'p1', false);
    console.log('After executeSpellAction: isGameOver=', battleState.isGameOver, 'P2 comm at 59:', battleState.grid[59]);
  }
`, context);
