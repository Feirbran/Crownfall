const fs = require('fs');
const vm = require('vm');

const alphaCode = fs.readFileSync('cards_alpha.js', 'utf8');
const betaCode = fs.readFileSync('cards_beta.js', 'utf8');
const html = fs.readFileSync('crownfall.html', 'utf8');
const scriptCode = html.match(/<script>([\s\S]*?)<\/script>/)[1];

const testCode = `
console.log('Valeria Art:', getCardArtUrl(COMMANDERS.valeria));
console.log('Malakor Art:', getCardArtUrl(COMMANDERS.malakor));
console.log('Vespera Art:', getCardArtUrl(COMMANDERS.vespera));
console.log('Aurelius Art:', getCardArtUrl(COMMANDERS.aurelius));
console.log('Vulkan Art:', getCardArtUrl(COMMANDERS.vulkan));
console.log('Fante Corazzato Art:', getCardArtUrl(CARDS_DB['Fante Corazzato']));
console.log('Kraken Art:', getCardArtUrl(CARDS_DB['Kraken di Nebulosa']));
console.log('Valeria Art HTML contains assets/cards/valeria.jpg:', renderCardArtHtml(COMMANDERS.valeria).includes('assets/cards/valeria.jpg'));
console.log('Watermark Ferro contains svg:', getCardWatermarkSvg('Ferro').includes('<svg'));
console.log('Watermark Ceneri contains svg:', getCardWatermarkSvg('Ceneri').includes('<svg'));
console.log('Watermark Marea contains svg:', getCardWatermarkSvg('Marea').includes('<svg'));
console.log('Watermark Silenzio contains svg:', getCardWatermarkSvg('Silenzio').includes('<svg'));
console.log('Watermark Forgia contains svg:', getCardWatermarkSvg('Forgia').includes('<svg'));
`;

const fullCode = alphaCode + '\n' + betaCode + '\n' + scriptCode + '\n' + testCode;
const sandbox = {
  window: { addEventListener: () => {}, location: { hash: '' } },
  document: {
    getElementById: () => ({ innerHTML: '', textContent: '', appendChild: () => {}, classList: { add: () => {}, remove: () => {} }, style: {} }),
    querySelectorAll: () => [],
    createElement: () => ({ style: {}, classList: { add: () => {}, remove: () => {} } }),
    addEventListener: () => {}
  },
  console: console,
  setTimeout: () => {},
  localStorage: { getItem: () => null, setItem: () => {} },
  Math: Math,
  navigator: {}
};
vm.createContext(sandbox);
vm.runInContext(fullCode, sandbox);
