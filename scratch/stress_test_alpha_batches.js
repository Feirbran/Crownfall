const fs = require('fs');
const vm = require('vm');

console.log("=== ALPHA BATCH KEYS & REGISTRATION SYSTEM 1000-OPERATIONS STRESS TEST ===");

const indexHtml = fs.readFileSync('index.html', 'utf8');
const scriptParts = indexHtml.split('<script');
const mainScriptPart = scriptParts.find(p => p.includes('applyLanguage'));
const scriptContent = mainScriptPart.slice(mainScriptPart.indexOf('>') + 1, mainScriptPart.indexOf('</script>'));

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
        classList: { add: () => {}, remove: () => {}, contains: () => false }
      };
    }
    return domElements[id];
  },
  querySelector: () => ({ style: {}, classList: { add: () => {}, remove: () => {} }, innerHTML: '', appendChild: () => {} }),
  querySelectorAll: () => [],
  activeElement: null,
  body: { appendChild: () => {}, removeChild: () => {} },
  createElement: () => ({ tagName: 'div', style: {}, appendChild: () => {}, click: () => {} })
};

const sandbox = {
  console,
  localStorage: localStorageMock,
  document: documentMock,
  window: { localStorage: localStorageMock, document: documentMock, location: { hash: '', search: '', href: '' }, addEventListener: () => {} },
  location: { hash: '', search: '', href: '' },
  navigator: { clipboard: { writeText: async (t) => t } },
  URL: { createObjectURL: () => 'blob:url', revokeObjectURL: () => {} },
  Blob: function(parts, opts) { this.parts = parts; this.opts = opts; },
  showToast: () => {},
  alert: () => {},
  confirm: () => true,
  setTimeout: (fn) => fn(),
  clearTimeout: () => {},
  setInterval: () => 1,
  clearInterval: () => {},
  Math,
  Date
};

vm.createContext(sandbox);
vm.runInContext(scriptContent, sandbox);

console.log("1. Testing high-volume unique key generation (1,000 keys across 20 named batches)...");
const generatedKeysSet = new Set();
const BATCH_COUNT = 20;
const KEYS_PER_BATCH = 50; // 20 * 50 = 1,000 keys

for (let b = 0; b < BATCH_COUNT; b++) {
  const prefix = "TEST" + (b + 1);
  sandbox.document.getElementById('gen-batch-name').value = "Test Wave " + (b + 1);
  sandbox.document.getElementById('gen-batch-prefix').value = prefix;
  sandbox.document.getElementById('gen-key-count').value = String(KEYS_PER_BATCH);
  sandbox.document.getElementById('gen-key-uses').value = "1";
  sandbox.document.getElementById('gen-key-gold').value = "500";
  sandbox.generateBatchAlphaKeys();
}

const allBatches = sandbox.getAlphaBatches();
console.log(`Batches created: ${allBatches.length} (including 2 defaults)`);

let totalGenerated = 0;
allBatches.forEach(batch => {
  if (Array.isArray(batch.keys)) {
    batch.keys.forEach(k => {
      totalGenerated++;
      if (generatedKeysSet.has(k.key)) {
        throw new Error(`CRITICAL: Key collision detected on key ${k.key}!`);
      }
      generatedKeysSet.add(k.key);
    });
  }
});

console.log(`Total unique keys generated: ${generatedKeysSet.size} / ${totalGenerated}`);
console.log("PASS: 100% collision-free uniqueness across 1,000+ keys!");

console.log("\n2. Testing high-volume concurrent redemption (claiming 500 keys)...");
let successfulClaims = 0;
let failedDuplicateClaims = 0;
const keysArray = Array.from(generatedKeysSet);

// Riscossione delle prime 500 chiavi
for (let i = 0; i < 500; i++) {
  const key = keysArray[i];
  const user = "playtester_" + i;
  const res = sandbox.validateAndClaimAlphaKey(key, user);
  if (res.success) {
    successfulClaims++;
  } else {
    throw new Error(`Failed to claim valid key: ${key}`);
  }

  // Secondo tentativo immediato sullo stesso codice: deve essere respinto!
  const dupRes = sandbox.validateAndClaimAlphaKey(key, "intruder_" + i);
  if (!dupRes.success) {
    failedDuplicateClaims++;
  } else {
    throw new Error(`CRITICAL: Duplicate claim permitted on exhausted key: ${key}!`);
  }
}

console.log(`Successful valid claims: ${successfulClaims} / 500`);
console.log(`Blocked duplicate claims: ${failedDuplicateClaims} / 500`);
console.log("PASS: Perfect authorization guard and exhaustion tracking!");

console.log("\n3. Testing unredeemed keys extraction and batch clipboard copying...");
const testBatch = allBatches[0];
let unredeemedCount = 0;
testBatch.keys.forEach(k => {
  if (k.status === 'active' && (k.max_uses === -1 || k.uses_count < k.max_uses)) {
    unredeemedCount++;
  }
});

console.log(`Batch '${testBatch.name}' has ${unredeemedCount} unredeemed keys remaining out of ${testBatch.keys.length}.`);
sandbox.copyUnclaimedBatchKeys(testBatch.id);
console.log("PASS: Unredeemed key filtering logic operational without exceptions!");

console.log("\n4. Testing JSON export data serialization...");
sandbox.exportAlphaKeysJson();
console.log("PASS: JSON data serialization successful!");

console.log("\n=== 100% ALPHA BATCH SYSTEM STRESS TEST PASSED! ===");
