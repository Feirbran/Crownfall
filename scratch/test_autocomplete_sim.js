const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');

const sDb = content.indexOf('const COMMANDERS_POOL =');
const eDb = content.indexOf('const CARD_ART_MAP = {');
const dbCode = content.slice(sDb, eDb);

const sFn = content.indexOf('function autoCompleteDeck');
const eFn = content.indexOf('function surrenderMatch');
const fnCode = content.slice(sFn, eFn);

const sandbox = {
  console,
  userState: {
    activeDeckName: 'Mazzo Test',
    decks: {
      'Mazzo Test': { commanderId: 'vulkan', cards: [] }
    },
    collection: {}
  },
  showToast: (msg) => console.log('Toast:', msg),
  renderDeckBuilder: () => {},
  saveCloudState: () => {}
};

const vm = require('vm');
const ctx = vm.createContext(sandbox);

vm.runInContext(dbCode, ctx);
vm.runInContext(fnCode, ctx);
vm.runInContext("autoCompleteDeck();", ctx);

console.log("Deck count after autoCompleteDeck:", sandbox.userState.decks['Mazzo Test'].cards.length);
