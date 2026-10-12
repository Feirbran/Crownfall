const fs = require('fs');
const vm = require('vm');

const mockWindow = {
  addEventListener: () => {},
  removeEventListener: () => {},
  innerWidth: 1920,
  innerHeight: 1080,
  location: { reload: () => {} },
  AudioContext: class { createGain() { return { connect: () => {}, gain: { value: 1 } }; } }
};

const mockDoc = {
  addEventListener: () => {},
  removeEventListener: () => {},
  getElementById: (id) => ({
    id,
    innerHTML: '',
    textContent: '',
    style: {},
    classList: { add: () => {}, remove: () => {}, contains: () => false },
    appendChild: () => {},
    querySelectorAll: () => []
  }),
  createElement: (tag) => ({
    tagName: tag,
    innerHTML: '',
    textContent: '',
    style: {},
    classList: { add: () => {}, remove: () => {}, contains: () => false },
    appendChild: () => {}
  }),
  querySelectorAll: () => []
};

const ctx = vm.createContext({
  window: mockWindow,
  document: mockDoc,
  localStorage: { getItem: () => 'it', setItem: () => {} },
  setTimeout: () => {},
  clearTimeout: () => {},
  setInterval: () => {},
  clearInterval: () => {}
});

vm.runInContext(fs.readFileSync('cards_alpha.js', 'utf8').replace('const CARDS_ALPHA =', 'var CARDS_ALPHA ='), ctx);
vm.runInContext(fs.readFileSync('cards_beta.js', 'utf8').replace('const CARDS_BETA =', 'var CARDS_BETA ='), ctx);
vm.runInContext(fs.readFileSync('cards_i18n.js', 'utf8').replace('const CARDS_I18N =', 'var CARDS_I18N ='), ctx);

const indexHtml = fs.readFileSync('index.html', 'utf8');
const scriptParts = indexHtml.split('<script');
const mainScriptPart = scriptParts.find(p => p.includes('applyLanguage'));
const scriptContent = mainScriptPart.slice(mainScriptPart.indexOf('>') + 1, mainScriptPart.indexOf('</script>'));

vm.runInContext(scriptContent, ctx);

console.log('--- TEST RESULTS ---');
console.log('Valeria flavor:', ctx.COMMANDERS.valeria.flavor);
console.log('Fante Corazzato flavor:', ctx.CARDS_DB['Fante Corazzato'].flavor);
console.log('Altare flavor:', ctx.CARDS_DB['Altare'].flavor);
console.log('Balestriere flavor:', ctx.CARDS_DB['Balestriere della Guardia'].flavor);
console.log('getCardDisplayFlavor(Valeria):', ctx.getCardDisplayFlavor(ctx.COMMANDERS.valeria));
console.log('getCardDisplayFlavor(Fante Corazzato):', ctx.getCardDisplayFlavor(ctx.CARDS_DB['Fante Corazzato']));
