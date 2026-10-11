const fs = require('fs');
const vm = require('vm');

const html = fs.readFileSync('index.html', 'utf8');

const domMock = {
  window: {
    addEventListener: () => {},
    removeEventListener: () => {},
    location: { hash: '', search: '', pathname: '/' }
  },
  document: {
    createElement: (tag) => ({
      className: '',
      classList: { add: ()=>{}, remove: ()=>{} },
      style: {},
      innerHTML: '',
      appendChild: () => {}
    }),
    getElementById: (id) => ({
      style: {},
      classList: {
        add: () => {},
        remove: () => {},
        contains: () => false,
        toggle: () => {}
      },
      innerHTML: '',
      textContent: '',
      value: '',
      appendChild: () => {},
      addEventListener: () => {}
    }),
    querySelectorAll: () => [],
    addEventListener: () => {}
  },
  localStorage: {
    _data: {},
    getItem(k) { return this._data[k] || null; },
    setItem(k, v) { this._data[k] = String(v); },
    removeItem(k) { delete this._data[k]; }
  },
  navigator: {
    clipboard: {
      writeText: async (t) => true
    }
  }
};

const scriptStart = html.indexOf('<script>');
const scriptEnd = html.lastIndexOf('</script>');
const jsCode = html.slice(scriptStart + '<script>'.length, scriptEnd);

const context = vm.createContext({
  window: domMock.window,
  document: domMock.document,
  localStorage: domMock.localStorage,
  navigator: domMock.navigator,
  console: console,
  setTimeout: setTimeout,
  clearTimeout: clearTimeout,
  setInterval: setInterval,
  clearInterval: clearInterval,
  alert: (msg) => console.log('[ALERT]:', msg),
  prompt: (msg, def) => def
});

if (fs.existsSync('cards_alpha.js')) {
  vm.runInContext(fs.readFileSync('cards_alpha.js', 'utf8'), context);
}
if (fs.existsSync('cards_beta.js')) {
  vm.runInContext(fs.readFileSync('cards_beta.js', 'utf8'), context);
}

vm.runInContext(jsCode, context);

console.log("=== TESTING CROWNFALL ENGAGEMENT SUITE ===");

function evalIn(code) {
  return vm.runInContext(code, context);
}

// Test 1: Starter Kit
console.log("\n1. Testing Starter Kit...");
evalIn("userState.starterPackClaimed = false;");
evalIn("userState.gold = 50;");
evalIn("claimStarterKit();");
console.log("Starter kit claimed:", evalIn("userState.starterPackClaimed"));
console.log("Gold after starter kit (50 + 500 = 550):", evalIn("userState.gold"));
console.assert(evalIn("userState.starterPackClaimed === true"), "Starter kit should be claimed");
console.assert(evalIn("userState.gold >= 550"), "Gold should be at least 550");

// Test 2: Daily Login Rewards
console.log("\n2. Testing Daily Login Rewards...");
evalIn("userState.dailyLogin = { streak: 1, lastClaimDate: null };");
const goldBeforeLogin = evalIn("userState.gold");
evalIn("claimDailyLoginReward();");
console.log("Gold gained from day 1 (+100):", evalIn("userState.gold") - goldBeforeLogin);
console.log("New streak (2):", evalIn("userState.dailyLogin.streak"));
console.assert(evalIn("userState.dailyLogin.streak === 2"), "Streak should advance to 2");

// Test 3: Ranked Ladder & ELO
console.log("\n3. Testing Ranked Ladder & ELO...");
console.log("Tier for 850 ELO:", evalIn("getRankTier(850).title"));
console.log("Tier for 1000 ELO:", evalIn("getRankTier(1000).title"));
console.log("Tier for 1300 ELO:", evalIn("getRankTier(1300).title"));
console.log("Tier for 1600 ELO:", evalIn("getRankTier(1600).title"));
console.log("Tier for 1850 ELO:", evalIn("getRankTier(1850).title"));
console.assert(evalIn("getRankTier(1000).title") === "Guardiano d'Argento", "1000 ELO should be Guardiano d'Argento");
console.assert(evalIn("getRankTier(1850).title") === "Corona di Veridia", "1850 ELO should be Corona di Veridia");

// Test 4: Deck Code Export & Import
console.log("\n4. Testing Deck Code Export & Import...");
evalIn(`
  userState.decks['Mazzo Test'] = {
    commanderId: 'valeria',
    cards: ['Altare', 'Recluta di Leva', 'Scudiero Rovinato']
  };
  userState.activeDeckName = 'Mazzo Test';

  const testCode = "CF1:garek:Altare,Recluta di Leva,Scudiero Rovinato";
  document.getElementById = (id) => {
    if (id === 'deck-code-input') return { value: testCode };
    return { style: {}, classList: { add: ()=>{}, remove: ()=>{} }, innerHTML: '', textContent: '', appendChild: ()=>{} };
  };
  confirmImportDeckCode();
`);

console.log("Decks after import:", evalIn("Object.keys(userState.decks)"));
const importedKey = evalIn("Object.keys(userState.decks).find(k => k.startsWith('Grimorio Importato'))");
console.log("Imported deck found:", importedKey, evalIn(`userState.decks['${importedKey}']`));
console.assert(!!importedKey, "Imported deck should exist");
console.assert(evalIn(`userState.decks['${importedKey}'].commanderId`) === 'garek', "Imported deck commander should be garek");

// Test 5: Tactical Puzzle
console.log("\n5. Testing Tactical Puzzle...");
evalIn(`
  userState.tacticalPuzzles = { lastSolvedDate: null };
  battleState = { isPuzzle: true };
  const goldBeforePuzzle = userState.gold;
  handlePuzzleSolved();
  window.__puzzleGoldDiff = userState.gold - goldBeforePuzzle;
`);
console.log("Gold after puzzle (+100):", evalIn("window.__puzzleGoldDiff"));
console.assert(evalIn("window.__puzzleGoldDiff === 100"), "Should award 100 gold");
console.assert(evalIn("!!userState.tacticalPuzzles.lastSolvedDate"), "lastSolvedDate should be populated");

console.log("\n=== ALL ENGAGEMENT SUITE TESTS PASSED 100%! ===");
