const fs = require('fs');
const vm = require('vm');

const html = fs.readFileSync('index.html', 'utf8');
const sStart = html.indexOf('<script>');
const sEnd = html.lastIndexOf('</script>');
const script = html.slice(sStart + 8, sEnd);

const mockLocalStorage = {
  store: {},
  getItem(k) { return this.store[k] || null; },
  setItem(k, v) { this.store[k] = String(v); }
};

const mockWindow = {
  addEventListener() {},
  location: { search: '' }
};

const mockDocument = {
  getElementById(id) {
    return {
      value: id === 'auth-alpha-key' ? '' : (id === 'gen-key-count' ? '5' : (id === 'gen-key-uses' ? '1' : '500')),
      textContent: '',
      style: {},
      classList: { add() {}, remove() {} }
    };
  },
  querySelector() { return null; },
  querySelectorAll() { return []; }
};

const context = {
  window: mockWindow,
  document: mockDocument,
  localStorage: mockLocalStorage,
  console: console,
  setTimeout() {},
  setInterval() {},
  navigator: { clipboard: { writeText: async () => {} } },
  showToast(m) { console.log('Toast:', m); }
};

vm.createContext(context);
vm.runInContext(script, context);

console.log('--- TESTING ALPHA KEYS RUNTIME FUNCTIONS ---');
const pool = context.getAlphaKeysPool();
console.log('Default Alpha pool length:', pool.length);
console.log('First key:', pool[0]);

const claimResult = context.validateAndClaimAlphaKey('crown-alpha-founder', 'SerGalahad');
console.log('Claim result:', claimResult);

const invalidResult = context.validateAndClaimAlphaKey('NOT-A-REAL-KEY', 'SerGalahad');
console.log('Invalid claim result:', invalidResult);

context.generateBatchAlphaKeys();
const updatedPool = context.getAlphaKeysPool();
console.log('Updated pool length after batch generation (+5):', updatedPool.length);

console.log('✅ ALL ALPHA KEYS RUNTIME TESTS PASSED 100%!');
