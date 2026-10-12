const fs = require('fs');
const vm = require('vm');
const html = fs.readFileSync('index.html', 'utf8');

const domMock = {
  window: { addEventListener: ()=>{}, location: { hash: '' } },
  document: { createElement: ()=>({classList:{add:()=>{},remove:()=>{}},style:{},appendChild:()=>{}}), getElementById: ()=>({style:{},classList:{add:()=>{},remove:()=>{}},appendChild:()=>{}}), querySelectorAll: ()=>[], addEventListener: ()=>{} },
  localStorage: { getItem: ()=>null, setItem: ()=>{} }
};
const context = vm.createContext({
  window: domMock.window, document: domMock.document, localStorage: domMock.localStorage,
  console: console, setTimeout: setTimeout, clearTimeout: clearTimeout
});
if (fs.existsSync('cards_alpha.js')) vm.runInContext(fs.readFileSync('cards_alpha.js', 'utf8'), context);
if (fs.existsSync('cards_beta.js')) vm.runInContext(fs.readFileSync('cards_beta.js', 'utf8'), context);

const scriptStart = html.indexOf('<script>');
const scriptEnd = html.lastIndexOf('</script>');
vm.runInContext(html.slice(scriptStart + 8, scriptEnd), context);

vm.runInContext(`
  console.log("defaultBaseDeck length:", defaultBaseDeck.length);
  const missing = [...new Set(defaultBaseDeck)].filter(k => !CARDS_DB[k]);
  console.log("Unique in defaultBaseDeck:", [...new Set(defaultBaseDeck)]);
  console.log("Missing in CARDS_DB:", missing);
`, context);
