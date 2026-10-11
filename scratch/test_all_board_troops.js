const fs = require('fs');
const vm = require('vm');

const html = fs.readFileSync('index.html', 'utf8');
const scriptStart = html.indexOf('<script>');
const scriptEnd = html.lastIndexOf('</script>');
const jsCode = html.substring(scriptStart + '<script>'.length, scriptEnd);

function setupContext() {
  const domMock = {
    document: {
      querySelector: () => ({
        classList: { add: () => {}, remove: () => {}, contains: () => false },
        style: {}, appendChild: () => {}, innerHTML: '', textContent: '', dataset: {},
        setAttribute: () => {}, removeAttribute: () => {},
        querySelector: () => ({ classList: { add: () => {}, remove: () => {}, contains: () => false }, style: {}, setAttribute: () => {} }),
        querySelectorAll: () => [],
        getBoundingClientRect: () => ({ left: 0, top: 0, width: 50, height: 50 })
      }),
      querySelectorAll: () => [],
      getElementById: () => ({
        style: {}, innerHTML: '', textContent: '', dataset: {}, addEventListener: () => {},
        appendChild: () => {}, setAttribute: () => {}, removeAttribute: () => {},
        classList: { add: () => {}, remove: () => {}, contains: () => false }
      }),
      createElement: () => ({
        classList: { add: () => {}, remove: () => {} }, appendChild: () => {}, innerHTML: '', textContent: '', style: {}, dataset: {}, setAttribute: () => {}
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
    console: { log: () => {}, error: console.error, warn: () => {} },
    alert: () => {},
    sendNetMsg: () => {},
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
  return context;
}

console.log("=== COMPREHENSIVE BOARD TROOP MECHANICS TEST SUITE ===\n");

const ctx = setupContext();

const testResults = vm.runInContext(`
  (() => {
    const results = {};

    function initBlankState() {
      battleState = {
        isP2P: true,
        myRole: 'p1',
        phase: 'active',
        turn: 'p1',
        round: 1,
        p1: { name: 'P1', commander: { id: 'valeria', name: 'Valeria', hp: 24, att: 2 }, hp: 24, mana: 10, maxMana: 10, blood: 10, actions: 2, altarDeployedThisTurn: false, deck: [], hand: [], graveyard: [] },
        p2: { name: 'P2', commander: { id: 'morbida', name: 'Morbida', hp: 16, att: 2 }, hp: 16, mana: 10, maxMana: 10, blood: 10, actions: 2, altarDeployedThisTurn: false, deck: [], hand: [], graveyard: [] },
        grid: Array(64).fill(null),
        terrains: {},
        selectedSquare: null,
        selectedHandIndex: null,
        p1Placed: true,
        p2Placed: true,
        turnPhase: 2,
        isGameOver: false
      };
      // Commanders on corners to avoid checkWin triggers
      battleState.grid[0] = { owner: 'p1', type: 'commander', name: 'Valeria', hp: 24, att: 2, range: 1 };
      battleState.grid[63] = { owner: 'p2', type: 'commander', name: 'Morbida', hp: 16, att: 2, range: 1 };
    }

    // TEST 1: Push / Knockback troops (Lottatore da Trincea, Golia d'Ossidiana)
    initBlankState();
    battleState.grid[18] = { owner: 'p1', type: 'unit', name: 'Lottatore da Trincea', hp: 4, att: 2, range: 1, desc: "Spinge indietro di 1 casella qualsiasi pezzo colpito in mischia." };
    battleState.grid[26] = { owner: 'p2', type: 'unit', name: 'Bersaglio', hp: 5, att: 1, range: 1, desc: "Fanteria." };
    executeAttackAction(18, 26, 'p1', false);
    const bPos = battleState.grid.findIndex(p => p && p.name === 'Bersaglio');
    results.lottatorePush = {
      name: 'Lottatore da Trincea (Push)',
      works: bPos !== 26 && bPos !== -1,
      bPos: bPos,
      grid26: battleState.grid[26]?.name
    };

    // TEST 2: Cleave / Spazza (Guerriero con Spadone)
    initBlankState();
    battleState.grid[19] = { owner: 'p1', type: 'unit', name: 'Guerriero con Spadone', hp: 5, att: 3, range: 1, desc: "Spazza: quando attacca in mischia danneggia anche le 2 caselle ai fianchi del bersaglio." };
    battleState.grid[27] = { owner: 'p2', type: 'unit', name: 'Bersaglio Centro', hp: 6, att: 1, range: 1 };
    battleState.grid[26] = { owner: 'p2', type: 'unit', name: 'Fianco Sinistro', hp: 4, att: 1, range: 1 };
    battleState.grid[28] = { owner: 'p2', type: 'unit', name: 'Fianco Destro', hp: 4, att: 1, range: 1 };
    executeAttackAction(19, 27, 'p1', false);
    results.guerrieroSpadoneCleave = {
      name: 'Guerriero con Spadone (Cleave/Spazza)',
      works: battleState.grid[26]?.hp < 4 && battleState.grid[28]?.hp < 4,
      centerHp: battleState.grid[27]?.hp,
      leftHp: battleState.grid[26]?.hp,
      rightHp: battleState.grid[28]?.hp
    };

    // TEST 3: Alchimista Dissidente On-Death Toxic Puddle
    initBlankState();
    battleState.grid[20] = { owner: 'p1', type: 'unit', name: 'Alchimista Dissidente', hp: 1, att: 1, range: 1, desc: "Pozza tossica: alla morte avvelena la propria casella per 2 turni." };
    handlePieceDefeated(20, 'p2');
    results.alchimistaDissidenteDeath = {
      name: 'Alchimista Dissidente (On-Death Toxic Puddle)',
      works: !!battleState.terrains[20] && (battleState.terrains[20].type === 'poison' || battleState.terrains[20].type === 'toxic' || battleState.terrains[20].type === 'magma'),
      terrain20: battleState.terrains[20]
    };

    // TEST 4: Larvone Infetto On-Death Poison
    initBlankState();
    battleState.grid[21] = { owner: 'p1', type: 'unit', name: 'Larvone Infetto', hp: 1, att: 2, range: 1, desc: "Slancio (diagonale): muove in diagonale e attacca subito; alla morte avvelena la casella." };
    handlePieceDefeated(21, 'p2');
    results.larvoneInfettoDeath = {
      name: 'Larvone Infetto (On-Death Poison)',
      works: !!battleState.terrains[21],
      terrain21: battleState.terrains[21]
    };

    // TEST 5: Commander Heals Cap above 20 HP
    initBlankState();
    battleState.p1.commander.hp = 36; // Justiciar Kael
    battleState.p1.hp = 18;
    battleState.grid[0].hp = 18;
    battleState.p1.deck = ['Fante Corazzato', 'Fante Corazzato', 'Fante Corazzato'];
    battleState.p1.hand = ['Giuramento Ancestrale'];
    // Giuramento Ancestrale heals +4 HP -> should reach 22 HP (above 20)!
    executeSpellAction(0, 'Giuramento Ancestrale', 'p1', false);
    results.healCap = {
      name: 'Commander Heal Cap (> 20 HP)',
      works: battleState.p1.hp === 22 && battleState.grid[0].hp === 22,
      commHp: battleState.p1.hp,
      gridCommHp: battleState.grid[0].hp,
      expected: 22
    };

    return results;
  })()
`, ctx);

console.log("TEST RESULTS AUDIT:");
console.log(JSON.stringify(testResults, null, 2));
