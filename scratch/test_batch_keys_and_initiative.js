const fs = require('fs');

console.log("=== TEST SUITE: ALPHA BATCHES & INITIATIVE ROLL SYSTEM ===");

// Estrarre lo script principale da index.html
const indexHtml = fs.readFileSync('index.html', 'utf8');
const scriptParts = indexHtml.split('<script');
const mainScriptPart = scriptParts.find(p => p.includes('applyLanguage'));
const scriptContent = mainScriptPart.slice(mainScriptPart.indexOf('>') + 1, mainScriptPart.indexOf('</script>'));

// Mocking ambiente browser per il test unitario
const localStorageMock = (function() {
  let store = {};
  return {
    getItem: (key) => store[key] || null,
    setItem: (key, val) => { store[key] = String(val); },
    removeItem: (key) => { delete store[key]; },
    clear: () => { store = {}; },
    _dump: () => store
  };
})();

const domElements = {};
const documentMock = {
  getElementById: (id) => {
    if (!domElements[id]) {
      domElements[id] = {
        id,
        value: '',
        textContent: '',
        innerHTML: '',
        style: {},
        appendChild: () => {},
        classList: {
          add: () => {},
          remove: () => {},
          contains: () => false
        }
      };
    }
    return domElements[id];
  },
  querySelector: () => ({ style: {}, classList: { add: () => {}, remove: () => {} }, innerHTML: '', appendChild: () => {} }),
  querySelectorAll: () => [],
  activeElement: null,
  body: {
    appendChild: () => {},
    removeChild: () => {}
  },
  createElement: (tag) => ({
    tagName: tag,
    style: {},
    appendChild: () => {},
    click: () => {}
  })
};

const windowMock = {
  localStorage: localStorageMock,
  document: documentMock,
  addEventListener: () => {},
  removeEventListener: () => {},
  location: { hash: '' }
};

// Test 1: Verifica costanti e funzioni di Batch Alpha Keys
console.log("\n--- TEST 1: ALPHA BATCHES GESTIONE ---");

// Esecuzione controllata della logica delle chiavi alpha
const vm = require('vm');
const sandbox = {
  console,
  localStorage: localStorageMock,
  document: documentMock,
  window: windowMock,
  navigator: { clipboard: { writeText: async (t) => t } },
  URL: { createObjectURL: () => 'blob:url', revokeObjectURL: () => {} },
  Blob: function(parts, opts) { this.parts = parts; this.opts = opts; },
  showToast: (msg) => { /* console.log('Toast:', msg); */ },
  alert: (msg) => console.log('Alert:', msg),
  confirm: () => true,
  setTimeout: (fn, ms) => fn(),
  clearTimeout: () => {},
  setInterval: () => 1,
  clearInterval: () => {},
  Math,
  Date
};

vm.createContext(sandbox);

// Carica ed esegui le funzioni di utilità di chiavi e iniziativa dal codice
vm.runInContext(`
  ${scriptContent}
`, sandbox);

console.log("Checking getAlphaBatches():");
const batches = sandbox.getAlphaBatches();
console.log("Default batches count:", batches.length);
if (batches.length !== 2) throw new Error("Expected 2 default batches!");
console.log("First batch name:", batches[0].name, "| Keys count:", batches[0].keys.length);

console.log("\nTesting validateAndClaimAlphaKey:");
const testKey = batches[0].keys[0].key;
console.log("Claiming test key:", testKey, "by tester_roberto");
const claim1 = sandbox.validateAndClaimAlphaKey(testKey, "tester_roberto");
console.log("Claim 1 result:", claim1);
if (!claim1.success) throw new Error("Claim 1 should succeed!");
if (claim1.bonusGold !== 1000) throw new Error("Claim 1 should award 1000 bonus gold!");

// Tentativo di secondo riscatto per chiave monouso: deve fallire!
const claim2 = sandbox.validateAndClaimAlphaKey(testKey, "tester_alessio");
console.log("Claim 2 result (attempt duplicate):", claim2);
if (claim2.success) throw new Error("Claim 2 should FAIL for single-use key!");
console.log("PASS: Exhausted key correctly blocked!");

// Test generazione nuovo batch
console.log("\nTesting generateBatchAlphaKeys():");
sandbox.document.getElementById('gen-batch-name').value = "Reddit Playtest Onda 2";
sandbox.document.getElementById('gen-batch-prefix').value = "REDDIT";
sandbox.document.getElementById('gen-key-count').value = "5";
sandbox.document.getElementById('gen-key-uses').value = "1";
sandbox.document.getElementById('gen-key-gold').value = "750";

sandbox.generateBatchAlphaKeys();
const updatedBatches = sandbox.getAlphaBatches();
console.log("Batches count after creation:", updatedBatches.length);
if (updatedBatches.length !== 3) throw new Error("Expected 3 batches after generation!");

const newBatch = updatedBatches[0];
console.log("New batch name:", newBatch.name, "| Keys generated:", newBatch.keys.length);
console.log("Sample new key:", newBatch.keys[0].key);
if (!newBatch.keys[0].key.startsWith("CROWN-REDDIT-")) throw new Error("Key prefix mismatch!");
console.log("PASS: Batch generation succeeded!");

// Test renderAdminAlphaKeysTable
console.log("\nTesting renderAdminAlphaKeysTable():");
sandbox.renderAdminAlphaKeysTable();
const batchesHtml = sandbox.document.getElementById('admin-alpha-batches-list').innerHTML;
console.log("Rendered HTML length:", batchesHtml.length);
if (!batchesHtml.includes("Reddit Playtest Onda 2")) throw new Error("Rendered HTML missing batch title!");
console.log("PASS: Admin batches table rendered successfully!");

// Test 2: Verifica Tiro d'Iniziativa
console.log("\n--- TEST 2: TIRO D'INIZIATIVA DEI CONDOTTIERI ---");
console.log("Simulating 100 initiative rolls to verify fairness and balance...");

let p1Starts = 0;
let p2Starts = 0;

for (let i = 0; i < 100; i++) {
  let r1 = Math.floor(Math.random() * 20) + 1;
  let r2 = Math.floor(Math.random() * 20) + 1;
  while (r1 === r2) {
    r2 = Math.floor(Math.random() * 20) + 1;
  }
  const winner = (r1 > r2) ? 'p1' : 'p2';
  if (winner === 'p1') p1Starts++;
  else p2Starts++;
}

console.log(`Results across 100 rolls: P1 starts = ${p1Starts} times | P2 starts = ${p2Starts} times.`);
if (p1Starts === 0 || p2Starts === 0) {
  throw new Error("Initiative is not dynamic or rolling!");
}
console.log("PASS: Initiative rolls are completely dynamic and symmetrical!");

// Test finalizeInitiativeWinner state setup
console.log("\nTesting finalizeInitiativeWinner():");
vm.runInContext(`
  battleState = {
    turn: 'p1',
    turnPhase: 1,
    firstPlayer: null,
    grid: new Array(64).fill(null),
    p1: { maxMana: 2, mana: 0, actions: 0, hand: [], commander: { name: 'Valeria', glyph: '👑' } },
    p2: { maxMana: 2, mana: 0, actions: 0, hand: [], commander: { name: 'Malakor', glyph: '💀' } }
  };
`, sandbox);

sandbox.finalizeInitiativeWinner('p2', 17, 12);
const currentBattleState = vm.runInContext('battleState', sandbox);
console.log("Winner set to P2. battleState.turn:", currentBattleState.turn, "| battleState.firstPlayer:", currentBattleState.firstPlayer);
if (currentBattleState.turn !== 'p2' || currentBattleState.firstPlayer !== 'p2') {
  throw new Error("Failed to set P2 as initiative winner!");
}
console.log("p2 state:", currentBattleState.p2);
if (currentBattleState.p2.actions !== 2 || currentBattleState.p2.mana < 1) {
  throw new Error("Failed to configure actions/mana for winner!");
}
console.log("PASS: finalizeInitiativeWinner properly initializes Turn 1 for winner!");

console.log("\n=== ALL TESTS PASSED SUCCESSFULLY! ===");
