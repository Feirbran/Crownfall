const fs = require('fs');
const vm = require('vm');
const html = fs.readFileSync('index.html', 'utf8');

const scriptMatches = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];
let fullJs = scriptMatches.map(m => m[1]).join('\n');

const ctx = {
  window: {},
  document: {
    getElementById: () => null,
    querySelectorAll: () => [],
    querySelector: () => null,
    createElement: () => ({ style: {}, classList: { add:()=>{}, remove:()=>{} }, setAttribute:()=>{} })
  },
  localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
  navigator: { userAgent: 'node' },
  console: console,
  setTimeout: (cb) => cb(),
  clearTimeout: () => {},
  setInterval: () => {},
  clearInterval: () => {}
};
ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext(fullJs, ctx);

vm.runInContext(`
  initBlankState();
  battleState.p1.commander = { name: 'Justiciar Kael', hp: 36 };
  battleState.p1.hp = 18;
  battleState.grid[0] = { owner: 'p1', type: 'commander', name: 'Justiciar Kael', hp: 18 };
  battleState.p1.hand = ['Giuramento Ancestrale'];
  battleState.p1.mana = 10;
  console.log('Hand before:', battleState.p1.hand);
  console.log('Mana before:', battleState.p1.mana);
  console.log('Card in DB:', CARDS_DB['Giuramento Ancestrale']);
  executeSpellAction(0, 'Giuramento Ancestrale', 'p1', false);
  console.log('p1.hp after:', battleState.p1.hp);
  console.log('grid[0].hp after:', battleState.grid[0].hp);
`, ctx);
