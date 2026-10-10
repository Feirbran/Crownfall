const fs = require('fs');
const vm = require('vm');

const alphaCode = fs.readFileSync('cards_alpha.js', 'utf8');
const cards = vm.runInNewContext(alphaCode + '; CARDS_ALPHA;');

const manifest = {};
for (const [name, card] of Object.entries(cards)) {
  const cleanName = name
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '_')
    .replace(/_+/g, '_')
    .replace(/^_|_$/g, '');
  const filename = cleanName + '.jpg';
  
  manifest[name] = {
    faction: card.faction,
    type: card.type,
    rarity: card.rarity,
    desc: card.desc,
    filename: filename,
    prompt: `Dark fantasy masterwork oil painting of ${name}, ${card.faction} faction (${card.type}), detailed dark fantasy illustration, dramatic atmospheric lighting, high fidelity art`
  };
}

fs.writeFileSync('scratch/card_prompts_manifest.json', JSON.stringify(manifest, null, 2));
console.log('Successfully wrote scratch/card_prompts_manifest.json with', Object.keys(manifest).length, 'card prompts!');
