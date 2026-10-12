const fs = require('fs');
const vm = require('vm');
const html = fs.readFileSync('index.html', 'utf8');
const ctx = vm.createContext({});
vm.runInContext(fs.readFileSync('cards_alpha.js', 'utf8').replace('const CARDS_ALPHA =', 'var CARDS_ALPHA ='), ctx);
vm.runInContext(fs.readFileSync('cards_beta.js', 'utf8').replace('const CARDS_BETA =', 'var CARDS_BETA ='), ctx);

// Estrai tutte le coppie 'Nome': 'assets/cards/file.ext' dalla mappa immagini
const re = /'([^']+)':\s*'(assets\/cards\/[^']+)'/g;
const map = {};
let m;
while ((m = re.exec(html))) map[m[1]] = m[2];
console.log('Voci nella mappa immagini:', Object.keys(map).length);

const files = new Set(fs.readdirSync('assets/cards'));
const exist = (p) => files.has(p.replace('assets/cards/', ''));
for (const [label, set] of [['ALPHA', ctx.CARDS_ALPHA], ['BETA', ctx.CARDS_BETA]]) {
  const names = Object.keys(set);
  const mapped = names.filter(n => map[n]);
  const missingMap = names.filter(n => !map[n]);
  const brokenFile = mapped.filter(n => !exist(map[n]));
  console.log(`${label}: ${names.length} carte | con voce in mappa: ${mapped.length} | senza voce: ${missingMap.length} | file mappato mancante: ${brokenFile.length}`);
  if (missingMap.length) console.log('  esempi senza immagine:', missingMap.slice(0, 8).join(' | '));
}
// Immagini riusate da piu carte
const usage = {};
Object.entries(map).forEach(([n, f]) => { usage[f] = (usage[f] || 0) + 1; });
const shared = Object.entries(usage).filter(([, c]) => c > 1);
console.log('File immagine condivisi da >1 voce:', shared.length);
// Beta: quante usano un'immagine di Alpha
const alphaFiles = new Set(Object.keys(ctx.CARDS_ALPHA).map(n => map[n]).filter(Boolean));
const betaUnique = Object.keys(ctx.CARDS_BETA).filter(n => !(n in ctx.CARDS_ALPHA));
console.log('Beta uniche con immagine propria:', betaUnique.filter(n => map[n] && !alphaFiles.has(map[n])).length, '/', betaUnique.length);
