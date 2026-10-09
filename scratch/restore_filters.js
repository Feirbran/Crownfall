const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

const regex = /if\s*\(fTypeAll\)\s*fTypeAll\.textContent\s*=\s*isEn\s*\?\s*'All'\s*:\s*'Tutto';/;

if (!regex.test(html)) {
  console.error('Regex target not found!');
  process.exit(1);
}

const replacement = `const fTypeAll = document.getElementById('filter-type-all');
      if (fTypeAll) fTypeAll.textContent = isEn ? 'All' : 'Tutto';
      const fTypeAltar = document.getElementById('filter-type-altar');
      if (fTypeAltar) fTypeAltar.textContent = isEn ? '🏛️ Altars' : '🏛️ Altari';
      const fTypeUnit = document.getElementById('filter-type-unit');
      if (fTypeUnit) fTypeUnit.textContent = isEn ? 'Miniatures' : 'Truppe';
      const fTypeSpell = document.getElementById('filter-type-spell');
      if (fTypeSpell) fTypeSpell.textContent = isEn ? 'Spells' : 'Sortilegi';
      const fSetAll = document.getElementById('filter-set-all');`;

// Also notice lines below already have:
// if (fTypeAltar) ...
// if (fTypeUnit) ...
// if (fTypeSpell) ...
// if (fSetAll) ...
// So let's replace the whole block cleanly:
const fullBlockRegex = /if\s*\(fTypeAll\)\s*fTypeAll\.textContent[\s\S]*?if\s*\(fSetAll\)\s*fSetAll\.textContent\s*=\s*isEn\s*\?\s*'All Sets'\s*:\s*'Tutti i Set';/;

const cleanReplacement = `const fTypeAll = document.getElementById('filter-type-all');
      if (fTypeAll) fTypeAll.textContent = isEn ? 'All' : 'Tutto';
      const fTypeAltar = document.getElementById('filter-type-altar');
      if (fTypeAltar) fTypeAltar.textContent = isEn ? '🏛️ Altars' : '🏛️ Altari';
      const fTypeUnit = document.getElementById('filter-type-unit');
      if (fTypeUnit) fTypeUnit.textContent = isEn ? 'Miniatures' : 'Truppe';
      const fTypeSpell = document.getElementById('filter-type-spell');
      if (fTypeSpell) fTypeSpell.textContent = isEn ? 'Spells' : 'Sortilegi';
      const fSetAll = document.getElementById('filter-set-all');
      if (fSetAll) fSetAll.textContent = isEn ? 'All Sets' : 'Tutti i Set';`;

if (!fullBlockRegex.test(html)) {
  console.error('fullBlockRegex not found!');
  process.exit(1);
}

html = html.replace(fullBlockRegex, cleanReplacement);
fs.writeFileSync('index.html', html, 'utf8');
fs.writeFileSync('crownfall.html', html, 'utf8');
console.log('Successfully replaced filter declarations in index.html and crownfall.html');
