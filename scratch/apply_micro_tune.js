const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

html = html.replace(
  '"Kaelen": { faction: "Marea", glyph: "🌀", shortName: "KAELEN", hp: 39,',
  '"Kaelen": { faction: "Marea", glyph: "🌀", shortName: "KAELEN", hp: 38,'
);

html = html.replace(
  '"Justiciar Kael": { faction: "Silenzio", glyph: "📜", shortName: "J. KAEL", hp: 40,',
  '"Justiciar Kael": { faction: "Silenzio", glyph: "📜", shortName: "J. KAEL", hp: 41,'
);

fs.writeFileSync('index.html', html, 'utf8');
fs.writeFileSync('crownfall.html', html, 'utf8');

console.log('Successfully micro-tuned Kaelen and Justiciar Kael');
