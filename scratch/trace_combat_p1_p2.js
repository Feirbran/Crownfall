const fs = require('fs');
const vm = require('vm');

const html = fs.readFileSync('index.html', 'utf8');
const scriptStart = html.indexOf('<script>');
const scriptEnd = html.lastIndexOf('</script>');
const jsCode = html.substring(scriptStart + '<script>'.length, scriptEnd);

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
  console: console,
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

vm.runInContext(`
  const p1CommData = COMMANDERS['valeria'];
  const p2CommData = COMMANDERS['garek'];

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
    return deck;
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

  battleState.grid[3] = { owner: 'p1', type: 'commander', cardId: p1CommData.id, name: p1CommData.name, hp: p1CommData.hp, att: p1CommData.att, move: p1CommData.move, range: 1, glyph: p1CommData.glyph, rarity: 'legendary', riteDesc: p1CommData.riteDesc, riteCost: p1CommData.riteCost, archetype: p1CommData.archetype, exhausted: false };
  battleState.grid[59] = { owner: 'p2', type: 'commander', cardId: p2CommData.id, name: p2CommData.name, hp: p2CommData.hp, att: p2CommData.att, move: p2CommData.move, range: 1, glyph: p2CommData.glyph, rarity: 'legendary', riteDesc: p2CommData.riteDesc, riteCost: p2CommData.riteCost, archetype: p2CommData.archetype, exhausted: false };

  for (let i = 0; i < 4; i++) { drawCard('p1'); drawCard('p2'); }

  for (let r = 1; r <= 8; r++) {
    console.log('--- ROUND ' + r + ' ---');
    startTurnFor('p1');
    console.log('P1 Turn Start: P1 HP=' + battleState.p1.hp + ' (grid: ' + battleState.grid[battleState.grid.findIndex(p=>p&&p.owner==='p1'&&p.type==='commander')]?.hp + '), P2 HP=' + battleState.p2.hp);
    
    // Simulate actions
    const comm1Idx = battleState.grid.findIndex(p => p && p.owner === 'p1' && p.type === 'commander');
    const comm2Idx = battleState.grid.findIndex(p => p && p.owner === 'p2' && p.type === 'commander');
    console.log('Positions: P1 Comm=' + comm1Idx + ' (r' + Math.floor(comm1Idx/8) + 'c' + (comm1Idx%8) + '), P2 Comm=' + comm2Idx + ' (r' + Math.floor(comm2Idx/8) + 'c' + (comm2Idx%8) + ')');

    // Run P1 turn
    // (units deployment and move)
    let p1Units = battleState.grid.map((p, idx) => p && p.owner === 'p1' ? idx : null).filter(x => x !== null);
    console.log('P1 pieces on board:', p1Units);

    handleTurnEndFor('p1');

    startTurnFor('p2');
    console.log('P2 Turn Start: P1 HP=' + battleState.p1.hp + ', P2 HP=' + battleState.p2.hp);
    handleTurnEndFor('p2');
    if (battleState.isGameOver) break;
  }
`, context);
