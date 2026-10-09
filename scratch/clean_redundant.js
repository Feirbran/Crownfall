const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

const targetSection = `      // Deckbuilder Extra Controls
      const fTypeAll = document.getElementById('filter-type-all');
      if (fTypeAll) fTypeAll.textContent = isEn ? 'All Types' : 'Tutto';
      const fTypeAltar = document.getElementById('filter-type-altar');
      if (fTypeAltar) fTypeAltar.textContent = isEn ? '🏛️ Altars' : '🏛️ Altari';
      const fTypeUnit = document.getElementById('filter-type-unit');
      if (fTypeUnit) fTypeUnit.textContent = isEn ? 'Units' : 'Truppe';
      const fTypeSpell = document.getElementById('filter-type-spell');
      if (fTypeSpell) fTypeSpell.textContent = isEn ? 'Spells' : 'Sortilegi';
      const fSetAll = document.getElementById('filter-set-all');
      if (fSetAll) fSetAll.textContent = isEn ? 'All Sets' : 'Tutti i Set';
      const manaPipAll = document.querySelector('.mana-pip-filter[data-mana="all"]');
      if (manaPipAll) manaPipAll.textContent = isEn ? 'All' : 'Tutti';
      const searchInp = document.getElementById('arena-search');
      if (searchInp) searchInp.placeholder = isEn ? '🔍 Search by name, text or type...' : '🔍 Cerca nome...';
      const btnNewDeck = document.querySelector('#pane-deck .arena-filter-group button:nth-of-type(1)');
      if (btnNewDeck) btnNewDeck.textContent = isEn ? '+ New Deck' : '+ Nuovo';
      const btnGuideDeck = document.querySelector('#pane-deck .arena-filter-group button:nth-of-type(2)');
      if (btnGuideDeck) {
        btnGuideDeck.textContent = isEn ? '📖 Deckbuilding Guide' : '📖 Guida Deckbuilding';
        btnGuideDeck.title = isEn ? 'Consult the Grimoire Tactical Construction Manual' : 'Consulta il Manuale Strategico di Costruzione del Grimorio';
      }`;

html = html.replace(targetSection, `      const searchInp = document.getElementById('arena-search');
      if (searchInp) searchInp.placeholder = isEn ? '🔍 Search by name, text or type...' : '🔍 Cerca nome...';`);

fs.writeFileSync('index.html', html, 'utf8');
fs.writeFileSync('crownfall.html', html, 'utf8');
console.log('Cleaned redundant deckbuilder block');
