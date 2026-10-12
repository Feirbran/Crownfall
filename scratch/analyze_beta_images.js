const fs = require('fs');
const vm = require('vm');

const ctx = vm.createContext({});
vm.runInContext(fs.readFileSync('cards_alpha.js', 'utf8').replace('const CARDS_ALPHA =', 'var CARDS_ALPHA ='), ctx);
vm.runInContext(fs.readFileSync('cards_beta.js', 'utf8').replace('const CARDS_BETA =', 'var CARDS_BETA ='), ctx);

const slug = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');

const existingFiles = new Set(fs.readdirSync('assets/cards').map(f => f.replace(/\.\w+$/, '')));

const betaNames = Object.keys(ctx.CARDS_BETA);
console.log('Total cards in Set Beta:', betaNames.length);

const missing = [];
const existing = [];

betaNames.forEach(name => {
  const s = slug(name);
  if (existingFiles.has(s)) {
    existing.push({ name, slug: s });
  } else {
    missing.push({ name, slug: s, faction: ctx.CARDS_BETA[name].faction, type: ctx.CARDS_BETA[name].type, desc: ctx.CARDS_BETA[name].desc });
  }
});

console.log('Beta cards with existing image:', existing.length);
console.log('Beta cards missing image:', missing.length);

const byFaction = {};
missing.forEach(m => {
  byFaction[m.faction] = (byFaction[m.faction] || 0) + 1;
});
console.log('Missing by faction:', byFaction);
