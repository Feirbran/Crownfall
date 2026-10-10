const fs = require('fs');
const vm = require('vm');

const alphaCode = fs.readFileSync('cards_alpha.js', 'utf8');
const betaCode = fs.readFileSync('cards_beta.js', 'utf8');
const html = fs.readFileSync('crownfall.html', 'utf8');
const scriptParts = html.split('<script');
const mainScriptPart = scriptParts.find(p => p.includes('applyLanguage'));
const scriptCode = mainScriptPart.slice(mainScriptPart.indexOf('>') + 1, mainScriptPart.indexOf('</script>'));

const testCode = `
console.log('--- 1. defaultBaseDeck count: ---');
console.log('defaultBaseDeck.length:', defaultBaseDeck.length);
if (defaultBaseDeck.length !== 40) throw new Error('defaultBaseDeck is not 40!');

console.log('--- 2. ensureDeckStandardCards tests: ---');
const emptyFilled = ensureDeckStandardCards({ cards: [] });
console.log('ensureDeckStandardCards from empty:', emptyFilled.length);
if (emptyFilled.length !== 40) throw new Error('ensureDeckStandardCards did not fill to 40!');

const partial10 = ['Altare', 'Altare', 'Recluta di Leva', 'Segugio Randagio'];
const partialFilled = ensureDeckStandardCards({ cards: partial10 });
console.log('ensureDeckStandardCards from 4 cards:', partialFilled.length);
if (partialFilled.length !== 40) throw new Error('partial deck was not filled to 40!');

console.log('--- 3. autoCompleteDeck for all 10 Commanders: ---');
for (const [commId, comm] of Object.entries(COMMANDERS)) {
  if (typeof comm === 'object' && comm.name) {
    userState.decks['test_' + commId] = { commanderId: commId, cards: [] };
    userState.activeDeckName = 'test_' + commId;
    autoCompleteDeck();
    const d = userState.decks['test_' + commId];
    if (d.cards.length !== 40) throw new Error('Commander ' + comm.name + ' deck count is ' + d.cards.length + ', expected 40!');
    
    // Check legality
    const illegal = d.cards.filter(cId => {
      const c = CARDS_DB[cId];
      return c && c.faction !== comm.faction && c.faction !== 'Neutral';
    });
    if (illegal.length > 0) throw new Error('Illegal cards in ' + comm.name + ': ' + illegal.join(', '));
    
    // Check altar count
    const altars = d.cards.filter(cId => CARDS_DB[cId]?.type === 'altar').length;
    if (altars < 4) throw new Error('Less than 4 altars in ' + comm.name + ': ' + altars);
    
    // Check 4x copy cap
    const counts = {};
    d.cards.forEach(id => counts[id] = (counts[id] || 0) + 1);
    const over4 = Object.entries(counts).filter(([id, cnt]) => cnt > 4);
    if (over4.length > 0) throw new Error('Over 4 copies in ' + comm.name + ': ' + JSON.stringify(over4));
    
    console.log('PASS: ' + comm.name + ' (' + comm.faction + '): exactly ' + d.cards.length + ' cards, ' + altars + ' altars, 0 illegal.');
  }
}

console.log('--- 4. clearCurrentDeck and rebuild test: ---');
userState.activeDeckName = 'test_valeria';
clearCurrentDeck();
console.log('After clearCurrentDeck:', userState.decks['test_valeria'].cards.length);
if (userState.decks['test_valeria'].cards.length !== 0) throw new Error('Deck was not cleared!');
autoCompleteDeck();
console.log('After re-running autoCompleteDeck:', userState.decks['test_valeria'].cards.length);
if (userState.decks['test_valeria'].cards.length !== 40) throw new Error('Rebuilt deck is not 40!');

console.log('--- ALL AUTOBUILDER TESTS PASSED 100%! ---');
`;

const sandbox = {
  window: { addEventListener: () => {}, location: { hash: '' } },
  document: {
    getElementById: () => ({ innerHTML: '', textContent: '', appendChild: () => {}, classList: { add: () => {}, remove: () => {} }, style: {} }),
    querySelectorAll: () => [],
    createElement: () => ({ style: {}, classList: { add: () => {}, remove: () => {} } }),
    addEventListener: () => {}
  },
  console: console,
  confirm: () => true,
  setTimeout: () => {},
  localStorage: { getItem: () => null, setItem: () => {} },
  Math: Math,
  navigator: {},
  showToast: (msg) => console.log('Toast:', msg)
};
vm.createContext(sandbox);
vm.runInContext(alphaCode + '\n' + betaCode + '\n' + scriptCode + '\n' + testCode, sandbox);
