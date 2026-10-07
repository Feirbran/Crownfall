// Unit test for match tracking and metadata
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
      style: {},
      appendChild: () => {},
      innerHTML: '',
      textContent: '',
      dataset: {}
    }),
    querySelectorAll: () => [],
    getElementById: (id) => ({
      style: {},
      innerHTML: '',
      textContent: '',
      dataset: {},
      appendChild: () => {},
      classList: { add: () => {}, remove: () => {}, contains: () => false }
    }),
    createElement: () => ({
      classList: { add: () => {}, remove: () => {}, contains: () => false },
      appendChild: () => {},
      innerHTML: '',
      textContent: '',
      style: {},
      dataset: {}
    })
  },
  window: { addEventListener: () => {}, location: { hash: '' } },
  location: { hash: '' },
  addEventListener: () => {},
  navigator: { clipboard: { writeText: () => Promise.resolve() } },
  localStorage: {
    _data: {},
    getItem(k) { return this._data[k] || null; },
    setItem(k, v) { this._data[k] = String(v); },
    removeItem(k) { delete this._data[k]; },
    key(i) { return Object.keys(this._data)[i] || null; },
    get length() { return Object.keys(this._data).length; }
  },
  setTimeout: (fn) => fn(),
  console: console
};
domMock.window = domMock;
domMock.global = domMock;

const context = vm.createContext(domMock);

// Load cards
let codeA = fs.readFileSync('cards_alpha.js', 'utf8').replace('const CARDS_ALPHA =', 'var CARDS_ALPHA =');
let codeB = fs.readFileSync('cards_beta.js', 'utf8').replace('const CARDS_BETA =', 'var CARDS_BETA =');
vm.runInContext(codeA, context);
vm.runInContext(codeB, context);
vm.runInContext(jsCode, context);

console.log('--- TESTING MATCH METADATA & STATS TRACKING ---');

const testResults = vm.runInContext(`
  (() => {
    // 1. Reset userState
    userState = {
      gold: 100,
      matchesPlayed: 0,
      matchesWon: 0,
      matchesLost: 0,
      matchHistory: []
    };

    // 2. Start a test match
    battleLogs = [];
    addLog("Inizio test match", "sys");

    battleState = {
      isP2P: false,
      myRole: 'p1',
      turn: 'p1',
      round: 1,
      p1: {
        name: 'P1 Valeria',
        commander: { id: 'valeria', name: 'Valeria', hp: 20 },
        mana: 3,
        maxMana: 3,
        actions: 2,
        hand: ['Fante Corazzato', 'Marcia Forzata'],
        deck: [],
        graveyard: []
      },
      p2: {
        name: 'IA Avversaria',
        commander: { id: 'malakor', name: 'Malakor', hp: 20 },
        mana: 1,
        maxMana: 1,
        actions: 2,
        hand: [],
        deck: [],
        graveyard: []
      },
      grid: Array(64).fill(null),
      selectedHandIndex: 0,
      isGameOver: false,
      matchTracker: {
        startTime: new Date().toISOString(),
        myRole: 'p1',
        myTurnCount: 0,
        actionsPerTurn: [],
        currentTurnActions: 0,
        cardsPlayed: [],
        cardsSummary: {},
        isFinalized: false
      }
    };
    battleState.grid[27] = { owner: 'p1', type: 'commander', name: 'Valeria', hp: 20, att: 3 };
    battleState.grid[35] = { owner: 'p2', type: 'commander', name: 'Malakor', hp: 20, att: 2 };

    // Turn 1:
    // Action 1: Deploy a card
    trackPlayerCardPlayed('Fante Corazzato', CARDS_DB['Fante Corazzato'] || { name: 'Fante Corazzato', type: 'unit', cost: 1 });
    trackPlayerAction('deploy');
    addLog("P1 schiera Fante Corazzato", "p1");

    // Action 2: Move
    trackPlayerAction('move');
    addLog("P1 muove", "p1");

    // End Turn 1
    handlePlayerTurnEndTracking('p1');

    // Turn 2:
    battleState.turn = 'p1';
    // Action 1: Spell
    trackPlayerCardPlayed('Marcia Forzata', CARDS_DB['Marcia Forzata'] || { name: 'Marcia Forzata', type: 'spell', cost: 1 });
    trackPlayerAction('spell');
    addLog("P1 lancia Marcia Forzata", "p1");

    // Action 2: Attack that slays enemy commander!
    trackPlayerAction('attack');
    addLog("P1 abbatte Malakor!", "p1");
    battleState.grid[35].hp = 0;

    // Finalize match as victory
    finalizeMatchRecord(true, 'commander_slain');

    return {
      matchesPlayed: userState.matchesPlayed,
      matchesWon: userState.matchesWon,
      matchesLost: userState.matchesLost,
      historyLength: userState.matchHistory.length,
      firstMatch: userState.matchHistory[0]
    };
  })()
`, context);

console.log('matchesPlayed:', testResults.matchesPlayed, '(expected 1)');
console.log('matchesWon:', testResults.matchesWon, '(expected 1)');
console.log('matchesLost:', testResults.matchesLost, '(expected 0)');
console.log('historyLength:', testResults.historyLength, '(expected 1)');

const m = testResults.firstMatch;
console.log('isWinner:', m.isWinner, '(expected true)');
console.log('turnCount:', m.turnCount, '(expected 2)');
console.log('actionsPerTurn:', m.actionsPerTurn, '(expected [2, 2])');
console.log('cardsPlayed.totalCount:', m.cardsPlayed.totalCount, '(expected 2)');
console.log('cardsPlayed.summary:', m.cardsPlayed.summary);
console.log('logs length:', m.logs.length, '(expected > 0)');

if (
  testResults.matchesPlayed === 1 &&
  testResults.matchesWon === 1 &&
  testResults.matchesLost === 0 &&
  testResults.historyLength === 1 &&
  m.isWinner === true &&
  m.turnCount === 2 &&
  Array.isArray(m.actionsPerTurn) &&
  m.actionsPerTurn.length === 2 &&
  m.actionsPerTurn[0] === 2 &&
  m.actionsPerTurn[1] === 2 &&
  m.cardsPlayed.totalCount === 2 &&
  m.logs.length > 0
) {
  console.log('🎉 ALL METADATA & STATS TRACKING CHECKS PASSED 100%!');
  process.exit(0);
} else {
  console.error('❌ VALIDATION FAILED!');
  process.exit(1);
}
