const fs = require('fs');
const path = require('path');

const manifestPath = path.join(__dirname, 'card_prompts_manifest.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

const assetsDir = path.join(__dirname, '..', 'assets', 'cards');
const existingFiles = new Set(fs.readdirSync(assetsDir));

console.log('Total files in assets/cards:', existingFiles.size);

// Build map entries
const mapEntries = [];

// 1. Commanders
mapEntries.push("      // 5 Founding Set Alpha Commanders");
const commanders = [
  ['valeria', 'assets/cards/valeria.jpg'],
  ['Valeria', 'assets/cards/valeria.jpg'],
  ['malakor', 'assets/cards/malakor.jpg'],
  ['Malakor', 'assets/cards/malakor.jpg'],
  ['vespera', 'assets/cards/vespera.jpg'],
  ['Vespera', 'assets/cards/vespera.jpg'],
  ['aurelius', 'assets/cards/aurelius.jpg'],
  ['Aurelius', 'assets/cards/aurelius.jpg'],
  ['vulkan', 'assets/cards/vulkan.jpg'],
  ['Vulkan', 'assets/cards/vulkan.jpg'],
];
for (const [k, v] of commanders) {
  mapEntries.push(`      '${k}': '${v}',`);
}

// 2. Generic Archetype fallback table (ONLY used when unique art is absent)
const genericArchetypeFallbacks = {
  'ballista_siege.jpg': ['balista', 'ariete', 'catapulta', 'carro di trincea', 'breach ram', 'siege'],
  'gate_titan.jpg': ['titano', 'colosso', 'baluardo', 'gate titan'],
  'crossbow_sniper.jpg': ['balestrier', 'arciere', 'sniper'],
  'cavalry_knight.jpg': ['cavaliere', 'campione', 'lanciere', 'knight'],
  'iron_footman.jpg': ['fante', 'sentinella', 'recluta', 'footman', 'guardia'],
  'ghoul_crypt.jpg': ['ghoul', 'sepolcr', 'rianimatore', 'fossa', 'masticatore'],
  'skeleton_horde.jpg': ['scheletr', 'legione', 'ossa', 'skeleton'],
  'pyro_cultist.jpg': ['cultist', 'eretico', 'ombra delle fosse'],
  'cinder_strike.jpg': ['catene di braci', 'patto della pira', 'esplosione spettrale', 'marea sepolcrale', 'salasso'],
  'abyssal_kraken.jpg': ['kraken', 'leviatano', 'medusa del vuoto'],
  'vortex_weaver.jpg': ['vortice', 'tessitore'],
  'abyssal_siren.jpg': ['sirena', 'ninfa'],
  'golden_paladin.jpg': ['paladino', 'aureo'],
  'tithe_monolith.jpg': ['monolito', 'decima', 'sigillo'],
  'silent_inquisitor.jpg': ['inquisitor', 'giustiziere', 'scriba'],
  'mechanical_hammerer.jpg': ['martellatore', 'incudine'],
  'furnace_automaton.jpg': ['automa', 'costrutto', 'minatore', 'servo'],
  'magma_golem.jpg': ['golem', 'fornace'],
  'ancient_altar.jpg': ['altare'],
  'shadow_assassin.jpg': ['assassin', 'mercenario', 'spia', 'ladro', 'predatore']
};

// 3. Unique Generated Card Artworks from Local GPU Engine
mapEntries.push("\n      // Unique Generated Card Artworks from Local GPU Engine (Set Alpha)");
let matchedCount = 0;
const registeredKeys = new Set(commanders.map(c => c[0].toLowerCase()));

for (const [cardName, data] of Object.entries(manifest)) {
  const fname = data.filename;
  if (existingFiles.has(fname)) {
    const artPath = `assets/cards/${fname}`;
    const safeKey = cardName.replace(/'/g, "\\'");
    mapEntries.push(`      '${safeKey}': '${artPath}',`);
    registeredKeys.add(cardName.toLowerCase());
    matchedCount++;

    // Add english name alias if available
    if (data.english_name && data.english_name !== cardName) {
      const safeEng = data.english_name.replace(/'/g, "\\'");
      mapEntries.push(`      '${safeEng}': '${artPath}',`);
      registeredKeys.add(data.english_name.toLowerCase());
    }
  }
}
console.log('Matched unique manifest cards:', matchedCount);

const mapContent = "    const CARD_ART_MAP = {\n" + mapEntries.join("\n") + "\n    };";

function updateFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  const startMark = "    const CARD_ART_MAP = {";
  const endMark = "    function getCardArtUrl(card) {";

  const sIdx = content.indexOf(startMark);
  const eIdx = content.indexOf(endMark);
  if (sIdx === -1 || eIdx === -1) {
    throw new Error(`Markers not found in ${filePath}`);
  }

  const before = content.slice(0, sIdx);
  const after = content.slice(eIdx);
  const updated = before + mapContent + "\n\n" + after;
  fs.writeFileSync(filePath, updated, 'utf8');
  console.log(`Updated ${filePath}`);
}

updateFile(path.join(__dirname, '..', 'index.html'));
updateFile(path.join(__dirname, '..', 'crownfall.html'));
console.log('Synchronization completed successfully!');
