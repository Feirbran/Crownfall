const fs = require('fs');
const vm = require('vm');
const ctx = vm.createContext({});
vm.runInContext(fs.readFileSync('cards_alpha.js', 'utf8').replace('const CARDS_ALPHA =', 'var CARDS_ALPHA ='), ctx);
vm.runInContext(fs.readFileSync('cards_beta.js', 'utf8').replace('const CARDS_BETA =', 'var CARDS_BETA ='), ctx);

function report(name, set) {
  const names = Object.keys(set);
  console.log(`\n===== ${name}: ${names.length} carte =====`);
  const by = (fn) => names.reduce((a, n) => { const k = fn(set[n]); a[k] = (a[k] || 0) + 1; return a; }, {});
  console.log('Fazione:', JSON.stringify(by(c => c.faction)));
  console.log('Rarita :', JSON.stringify(by(c => c.rarity)));
  console.log('Tipo   :', JSON.stringify(by(c => c.type)));
  console.log('Costo  :', JSON.stringify(by(c => c.type === 'unit' ? c.cost : 'n/a')));
  const matrix = {};
  names.forEach(n => {
    const c = set[n];
    matrix[c.faction] = matrix[c.faction] || { altar: 0, unit: 0, spell: 0, reaction: 0, other: 0 };
    if (matrix[c.faction][c.type] !== undefined) matrix[c.faction][c.type]++; else matrix[c.faction].other++;
  });
  console.table(matrix);
  const withFlavor = names.filter(n => set[n].flavor || set[n].flavour).length;
  console.log('Con flavor text:', withFlavor);
}
report('ALPHA', ctx.CARDS_ALPHA);
report('BETA', ctx.CARDS_BETA);
const a = Object.keys(ctx.CARDS_ALPHA), b = Object.keys(ctx.CARDS_BETA);
console.log('\nNomi in comune Alpha/Beta:', a.filter(n => b.includes(n)).length);
const imgs = new Set(fs.readdirSync('assets/cards').map(f => f.replace(/\.\w+$/, '')));
console.log('Immagini totali in assets/cards:', imgs.size);
const slug = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
console.log('Alpha senza immagine (slug semplice):', a.filter(n => !imgs.has(slug(n))).length, '/', a.length);
console.log('Beta senza immagine (slug semplice):', b.filter(n => !imgs.has(slug(n))).length, '/', b.length);
