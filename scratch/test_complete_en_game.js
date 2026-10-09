const fs = require('fs');
const vm = require('vm');

console.log('=== VERIFYING COMPLETE ENGLISH TRANSLATION SUITE ===\n');

// 1. Check file parity
const indexHtml = fs.readFileSync('index.html', 'utf8');
const crownHtml = fs.readFileSync('crownfall.html', 'utf8');
if (indexHtml !== crownHtml) {
  console.error('❌ Parity failed: index.html and crownfall.html differ!');
  process.exit(1);
}
console.log('✅ File Parity: index.html and crownfall.html are 100% byte-for-byte identical.');

// 2. Check cards_i18n.js
const cardsI18n = require('../cards_i18n.js');
const totalCardsI18n = Object.keys(cardsI18n.CARDS_I18N).length;
console.log(`✅ Cards Localization Database: ${totalCardsI18n} cards defined.`);
if (totalCardsI18n < 560) {
  console.error(`❌ Expected at least 560 cards, found ${totalCardsI18n}`);
  process.exit(1);
}

// 3. Check lore_tutorial_i18n.js
const loreTutorialI18n = require('../lore_tutorial_i18n.js');
if (!loreTutorialI18n.LORE_TUTORIAL_I18N || !loreTutorialI18n.LORE_TUTORIAL_I18N.en) {
  console.error('❌ LORE_TUTORIAL_I18N.en missing!');
  process.exit(1);
}
const enLore = loreTutorialI18n.LORE_TUTORIAL_I18N.en.lore;
const enTut = loreTutorialI18n.LORE_TUTORIAL_I18N.en.tutorial;
console.log(`✅ Canon Lore (EN): ${enLore.length} characters.`);
console.log(`✅ Tactical Manual (EN): ${enTut.length} characters.`);

if (!enLore.includes('CROWNFALL: LORE & WORLD ARCHITECTURE') || !enLore.includes('The Trinity of Myth')) {
  console.error('❌ Lore EN content mismatch!');
  process.exit(1);
}
if (!enTut.includes('CROWNFALL TACTICAL MANUAL') || !enTut.includes('Military Academy of the Five Thrones')) {
  console.error('❌ Tutorial EN content mismatch!');
  process.exit(1);
}

// 4. Test VM evaluation and presentation functions
const scriptMatches = [...indexHtml.matchAll(/<script[\s\S]*?>([\s\S]*?)<\/script>/gi)];
const mainScript = scriptMatches[6][1];

const sandbox = {
  window: {},
  location: { hash: '' },
  document: {
    addEventListener: () => {},
    getElementById: () => null,
    querySelector: () => null,
    querySelectorAll: () => []
  },
  navigator: { language: 'en-US' },
  localStorage: {
    getItem: (k) => (k === 'crownfall_lang' ? 'en' : null),
    setItem: () => {}
  },
  console: console,
  setTimeout: setTimeout,
  clearTimeout: clearTimeout,
  addEventListener: () => {},
  CARDS_ALPHA: {},
  CARDS_BETA: {},
  CARDS_I18N: cardsI18n.CARDS_I18N,
  LORE_TUTORIAL_I18N: loreTutorialI18n.LORE_TUTORIAL_I18N
};
sandbox.window = sandbox;

// Load cards_alpha and cards_beta into sandbox
const alphaCode = fs.readFileSync('cards_alpha.js', 'utf8');
const betaCode = fs.readFileSync('cards_beta.js', 'utf8');
vm.runInNewContext(alphaCode, sandbox);
vm.runInNewContext(betaCode, sandbox);
vm.runInNewContext(mainScript, sandbox);

console.log('✅ Main Script evaluated successfully in sandbox environment.');

// 5. Test getCardDisplayName and getCardDisplayDesc in both EN and IT
const sampleCards = [
  'Baluardo di Granito Vivente',
  'Fante Corazzato',
  'Barricata Improvvisata',
  'Giuramento Ancestrale',
  'Ariete da Breccia',
  'Monaco Mendicante'
];

sampleCards.forEach(cName => {
  sandbox.setLanguage('en');
  const enName = sandbox.getCardDisplayName(cName);
  sandbox.setLanguage('it');
  const itName = sandbox.getCardDisplayName(cName);
  sandbox.setLanguage('en');
  console.log(`   🃏 [${cName}] -> EN: "${enName}" | IT: "${itName}"`);
  if (!enName || enName === cName) {
    console.error(`❌ Card ${cName} display name failed to translate!`);
    process.exit(1);
  }
  if (itName !== cName) {
    console.error(`❌ Card ${cName} failed to preserve Italian original name!`);
    process.exit(1);
  }
});

// 6. Test Commander localization in EN and IT
const valeriaDummy = { name: 'Valeria', rite: 'Schianto Sismico', riteCost: 7, desc: 'Aura: Alleati e Altari adiacenti subiscono -1 danno; non scavalcabile da balzi a L. Rito (7🩸, 1⚡, max 1/turno): 2 danni ad area e respinta di 1 casella (+1 danno urto).' };

sandbox.setLanguage('en');
const valeriaEnDesc = sandbox.formatCommanderDesc(valeriaDummy);
sandbox.setLanguage('it');
const valeriaItDesc = sandbox.formatCommanderDesc(valeriaDummy);

console.log('\n✅ Valeria Commander Formatting:');
console.log('   [EN]:', valeriaEnDesc.slice(0, 100), '...');
console.log('   [IT]:', valeriaItDesc.slice(0, 100), '...');

if (!valeriaEnDesc.includes('PASSIVE AURA') || !valeriaEnDesc.includes('SUPREME RITE') || !valeriaEnDesc.includes('Seismic Slam')) {
  console.error('❌ Commander EN description tags missing!');
  process.exit(1);
}
if (!valeriaItDesc.includes('AURA PASSIVA') || !valeriaItDesc.includes("RITO D'ARMI") || !valeriaItDesc.includes('Schianto Sismico')) {
  console.error('❌ Commander IT description tags missing!');
  process.exit(1);
}

// 7. Test Lobby Move Labels in EN and IT
sandbox.setLanguage('en');
const moveKnightEn = sandbox.getLobbyMoveLabel('knight');
const moveOrthEn = sandbox.getLobbyMoveLabel('orth');
sandbox.setLanguage('it');
const moveKnightIt = sandbox.getLobbyMoveLabel('knight');
const moveOrthIt = sandbox.getLobbyMoveLabel('orth');

console.log(`\n✅ Move Labels:`);
console.log(`   Knight -> EN: "${moveKnightEn}" | IT: "${moveKnightIt}"`);
console.log(`   Orth   -> EN: "${moveOrthEn}" | IT: "${moveOrthIt}"`);

if (moveKnightEn !== 'L-Leap' || moveKnightIt !== 'Balzo a L') {
  console.error('❌ Move label translation mismatch!');
  process.exit(1);
}

console.log('\n🎉 ALL 7 TRANSLATION CHECKS COMPLETED WITH 100% SUCCESS!');
