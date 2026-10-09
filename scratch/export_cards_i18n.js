const fs = require('fs');

const translations = JSON.parse(fs.readFileSync('scratch/cards_translations_sample.json', 'utf8'));

let out = `// =============================================================================\n`;
out += `// CROWNFALL — Master Cards Localization (Set Alpha & Set Beta: 560 Cards)\n`;
out += `// Compatible with Engine v4.7+ (Presentation Layer)\n`;
out += `// =============================================================================\n\n`;
out += `const CARDS_I18N = {\n`;

const keys = Object.keys(translations);
keys.forEach((k, idx) => {
  const item = translations[k];
  const isLast = idx === keys.length - 1;
  out += `  ${JSON.stringify(k)}: { name: ${JSON.stringify(item.name)}, desc: ${JSON.stringify(item.desc)} }${isLast ? '' : ','}\n`;
});

out += `};\n`;

fs.writeFileSync('cards_i18n.js', out, 'utf8');
console.log(`Saved cards_i18n.js with ${keys.length} cards! File size: ${out.length} bytes.`);
