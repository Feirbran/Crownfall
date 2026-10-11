const fs = require('fs');
const vm = require('vm');

const indexBuf = fs.readFileSync('index.html');
const crownfallBuf = fs.readFileSync('crownfall.html');
if (!indexBuf.equals(crownfallBuf)) {
  console.error('FATAL: index.html and crownfall.html are NOT identical!');
  process.exit(1);
}

const html = indexBuf.toString('utf8');
const scriptStart = html.indexOf('<script>');
const scriptEnd = html.lastIndexOf('</script>');
const jsCode = html.substring(scriptStart + '<script>'.length, scriptEnd);

const domMock = {
  document: {
    querySelector: () => ({
      classList: { add: () => {}, remove: () => {}, contains: () => true },
      style: {},
      appendChild: () => {},
      innerHTML: '',
      textContent: '',
      dataset: {},
      setAttribute: () => {},
      removeAttribute: () => {},
      querySelector: () => ({ classList: { add: () => {}, remove: () => {}, contains: () => true }, style: {}, setAttribute: () => {} })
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
      classList: { add: () => {}, remove: () => {}, contains: () => true },
      querySelector: () => ({ classList: { add: () => {}, remove: () => {}, contains: () => true }, style: {}, setAttribute: () => {} })
    }),
    createElement: () => ({
      classList: { add: () => {}, remove: () => {}, contains: () => true },
      appendChild: () => {},
      innerHTML: '',
      textContent: '',
      style: {},
      dataset: {},
      setAttribute: () => {},
      removeAttribute: () => {}
    })
  },
  window: { addEventListener: () => {}, location: { hash: '', search: '', href: '' } },
  location: { hash: '', search: '', href: '' },
  addEventListener: () => {},
  navigator: {},
  localStorage: { getItem: () => null, setItem: () => {} },
  setTimeout: () => {},
  clearTimeout: () => {},
  console: console, alert: () => {}, sendNetMsg: () => {}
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
  battleState = {
    isP2P: true,
    myRole: 'p1',
    phase: 'active',
    turn: 'p1',
    round: 1,
    p1: {
      name: 'P1 Valeria',
      commander: { hp: 20, name: 'Valeria', glyph: '👑' },
      hp: 20,
      mana: 10,
      maxMana: 5,
      blood: 10,
      actions: 2,
      altarDeployedThisTurn: false,
      deck: ['Fante Corazzato'],
      hand: [],
      graveyard: []
    },
    p2: {
      name: 'P2 Garek',
      commander: { hp: 20, name: 'Garek', glyph: '⚔️' },
      hp: 20,
      mana: 10,
      maxMana: 5,
      blood: 6,
      actions: 2,
      altarDeployedThisTurn: false,
      deck: ['Balestriere della Guardia'],
      hand: [],
      graveyard: []
    },
    grid: new Array(64).fill(null),
    terrains: {}
  };
`, context);

console.log("--- TESTING ALCHIMISTA DA TRINCEA LIQUID FIRE & HAZARD TERRAIN ---");

const testRes = vm.runInContext(`
  (() => {
    // 1. Setup Alchimista at cell 18 (row 2, col 2)
    // and enemy at cell 34 (row 4, col 2) -> distance 2 orthogonal!
    battleState.grid[18] = {
      owner: 'p1',
      type: 'unit',
      cardId: 'alchimista_trincea',
      name: 'Alchimista da Trincea',
      hp: 4,
      att: 1,
      move: 'ortho',
      range: 2,
      desc: "Gittata 2: scaglia fuoco liquido creando terreno dannoso sulla casella colpita.",
      exhausted: false
    };

    battleState.grid[34] = {
      owner: 'p2',
      type: 'unit',
      cardId: 'nemico_1',
      name: 'Fante Nemico',
      hp: 5,
      att: 1,
      move: 'ortho',
      range: 1,
      desc: "Fanteria.",
      exhausted: false
    };

    // Test 1: Attack at Range 2
    executeAttackAction(18, 34, 'p1', false);
    const t1 = battleState.terrains[34];
    const hpAfterAtk1 = battleState.grid[34].hp;

    // Test 2: Turn Start for p2 on Liquid Fire (burn damage)
    startTurnFor('p2');
    const hpAfterBurn = battleState.grid[34].hp;

    // Test 3: Attack when adjacent (distance 1, from cell 26 to cell 34)
    battleState.grid[26] = {
      owner: 'p1',
      type: 'unit',
      cardId: 'alchimista_trincea',
      name: 'Alchimista da Trincea',
      hp: 4,
      att: 1,
      move: 'ortho',
      range: 2,
      desc: "Gittata 2: scaglia fuoco liquido creando terreno dannoso sulla casella colpita.",
      exhausted: false
    };
    battleState.terrains[34] = null; // Clear to test creation on adjacent attack
    executeAttackAction(26, 34, 'p1', false);
    const t3 = battleState.terrains[34];

    return {
      t1,
      hpAfterAtk1,
      hpAfterBurn,
      t3
    };
  })()
`, context);

console.log("Results:", testRes);

if (testRes.t1 && testRes.t1.type === 'magma' && testRes.t1.name === 'Fuoco Liquido') {
  console.log("✅ TEST 1 PASSED: Liquid Fire hazard terrain created at distance 2!");
} else {
  console.error("❌ TEST 1 FAILED!");
  process.exit(1);
}

if (testRes.hpAfterBurn === testRes.hpAfterAtk1 - 1) {
  console.log("✅ TEST 2 PASSED: Enemy unit burned for 1 damage at turn start on Liquid Fire!");
} else {
  console.error("❌ TEST 2 FAILED!");
  process.exit(1);
}

if (testRes.t3 && testRes.t3.type === 'magma' && testRes.t3.name === 'Fuoco Liquido') {
  console.log("✅ TEST 3 PASSED: Liquid Fire hazard terrain created on adjacent attack (distance 1)!");
} else {
  console.error("❌ TEST 3 FAILED!");
  process.exit(1);
}

console.log("\n🎉 ALL TESTS PASSED WITH 100% SUCCESS!");
