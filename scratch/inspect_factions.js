const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const scriptStart = html.indexOf('<script>');
const scriptEnd = html.lastIndexOf('</script>');
const jsCode = html.substring(scriptStart + '<script>'.length, scriptEnd);
const vm = require('vm');

const domMock = {
  document: { querySelector: () => null, querySelectorAll: () => [], getElementById: () => null, createElement: () => ({ classList: { add:()=>{}, remove:()=>{} }, style:{} }) },
  window: {}, location: {}, navigator: {}, localStorage: { getItem: () => null, setItem: () => {} },
  setTimeout: () => {}, clearTimeout: () => {}, setInterval: () => {}, clearInterval: () => {}, console: { log: ()=>{} },
  AudioContext: class { createOscillator() { return { frequency: { setValueAtTime: ()=>{} }, connect: ()=>{}, start: ()=>{}, stop: ()=>{} }; } createGain() { return { gain: { setValueAtTime: ()=>{} }, connect: ()=>{} }; } }
};
domMock.window = domMock;
const ctx = vm.createContext(domMock);
let codeA = fs.readFileSync('cards_alpha.js', 'utf8').replace('const CARDS_ALPHA =', 'var CARDS_ALPHA =');
let codeB = fs.readFileSync('cards_beta.js', 'utf8').replace('const CARDS_BETA =', 'var CARDS_BETA =');
vm.runInContext(codeA, ctx);
vm.runInContext(codeB, ctx);
vm.runInContext(jsCode, ctx);

const res = vm.runInContext(`
  (() => {
    const factions = {};
    Object.values(CARDS_DB).forEach(c => {
      const f = c.faction || 'Neutral';
      factions[f] = factions[f] || { units: [], spells: [], altars: [] };
      if (c.type === 'unit') factions[f].units.push(c.name);
      else if (c.type === 'spell' || c.type === 'reaction') factions[f].spells.push(c.name);
      else if (c.type === 'altar') factions[f].altars.push(c.name);
    });
    return Object.fromEntries(Object.entries(factions).map(([f, d]) => [f, { units: d.units.length, spells: d.spells.length, altars: d.altars.length }]));
  })()
`, ctx);

console.log("Factions Distribution:", JSON.stringify(res, null, 2));
