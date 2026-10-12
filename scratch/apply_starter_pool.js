const fs = require('fs');

let content = fs.readFileSync('index.html', 'utf8');

// 1. Define STARTER_BASE_POOL and isCardUnlocked helper
const starterPoolDefinition = `
    // =============================================================================
    // SET 0: IL MONOLITO DELL'ASSOLUTO (STARTER POOL DI VERIDIA)
    // Il nucleo archetipico delle carte esistenti prima della Caduta del Monolito.
    // Queste 20 carte fondamentali sono sbloccate in 4x per tutti i giocatori.
    // =============================================================================
    const STARTER_BASE_POOL = new Set([
      'Altare', 'Recluta di Leva', 'Scudiero Rovinato', 'Segugio Randagio',
      'Sentinella delle Mura', 'Mercenario Veterano', 'Giavellottiere Cieco',
      'Esploratore delle Cripte', 'Frantumare la Pietra', 'Marcia Forzata',
      'Carica Sfondante', 'Salasso Crudele', 'Barricata Improvvisata',
      'Sguardo del Monolito', 'Pozza di Sangue', 'Genio del Geniere',
      'Rito di Comunione', 'Furia dei Relitti', 'Spaccatura Terrestre', 'Contro-Urto'
    ]);

    function isCardUnlocked(cardOrId) {
      if (!cardOrId) return false;
      const id = typeof cardOrId === 'string' ? cardOrId : (cardOrId.id || cardOrId.name);
      if (STARTER_BASE_POOL.has(id)) return true;
      if (userState && userState.decks && userState.decks['Mazzo Base'] && userState.decks['Mazzo Base'].cards && userState.decks['Mazzo Base'].cards.includes(id)) {
        return true;
      }
      return Boolean(userState && userState.collection && (userState.collection[id] || 0) > 0);
    }

    function getCardAvailableCopies(cardId) {
      if (!cardId) return 0;
      if (STARTER_BASE_POOL.has(cardId)) return 4;
      if (userState && userState.decks && userState.decks['Mazzo Base'] && userState.decks['Mazzo Base'].cards && userState.decks['Mazzo Base'].cards.includes(cardId)) {
        const countInDeck = userState.decks['Mazzo Base'].cards.filter(x => x === cardId).length;
        const fromCol = (userState.collection && userState.collection[cardId]) || 0;
        return Math.min(4, Math.max(countInDeck, fromCol));
      }
      return Math.min(4, (userState && userState.collection && userState.collection[cardId]) || 0);
    }
`;

if (!content.includes('const STARTER_BASE_POOL =')) {
  const defaultDeckTarget = 'const defaultBaseDeck = [';
  content = content.replace(defaultDeckTarget, starterPoolDefinition + '\n    ' + defaultDeckTarget);
  console.log('Added STARTER_BASE_POOL definition');
}

// 2. Update CARDS_DB set attribution so STARTER_BASE_POOL cards get set '0'
const cardsDbOld = `// Attribuzione corretta del Set:
      // CARDS_ALPHA (290 carte) appartiene al Set α
      // Le carte uniche di CARDS_BETA (270 carte) appartengono al Set β
      // Le 20 carte base neutrali appartengono al Set α
      const isBetaOnly = (typeof CARDS_BETA !== 'undefined') && (key in CARDS_BETA) && (typeof CARDS_ALPHA === 'undefined' || !(key in CARDS_ALPHA));
      const setNum = raw.set || (isBetaOnly ? 'β' : 'α');`;

const cardsDbNew = `// Attribuzione corretta del Set (Set 0: Monolito, Set α: Alpha, Set β: Beta):
      const isBetaOnly = (typeof CARDS_BETA !== 'undefined') && (key in CARDS_BETA) && (typeof CARDS_ALPHA === 'undefined' || !(key in CARDS_ALPHA));
      const isSet0 = typeof STARTER_BASE_POOL !== 'undefined' && STARTER_BASE_POOL.has(key);
      const setNum = isSet0 ? '0' : (raw.set || (isBetaOnly ? 'β' : 'α'));`;

if (content.includes(cardsDbOld)) {
  content = content.replace(cardsDbOld, cardsDbNew);
  console.log('Updated CARDS_DB set attribution');
} else if (content.includes(cardsDbOld.replace(/\n/g, '\r\n'))) {
  content = content.replace(cardsDbOld.replace(/\n/g, '\r\n'), cardsDbNew.replace(/\n/g, '\r\n'));
  console.log('Updated CARDS_DB set attribution (CRLF)');
}

// 3. Update isUnlocked in deckbuilder render
const isUnlockedOld = `const isUnlocked = (card.set === 0 || card.set === 'α') || (userState.collection[card.id] || 0) > 0;`;
const isUnlockedNew = `const isUnlocked = isCardUnlocked(card);`;

if (content.includes(isUnlockedOld)) {
  content = content.replace(isUnlockedOld, isUnlockedNew);
  console.log('Updated deckbuilder isUnlocked check');
}

// 4. Update getAvailableCopies in deckbuilder
const copiesOld = `const getAvailableCopies = (cardId) => {
        const c = CARDS_DB[cardId];
        if (!c) return 0;
        const isAlpha = (c.set === 0 || c.set === 'α');
        if (isAlpha) return 4;
        return Math.min(4, (userState.collection && userState.collection[cardId]) || 0);
      };`;

const copiesNew = `const getAvailableCopies = (cardId) => getCardAvailableCopies(cardId);`;

if (content.includes(copiesOld)) {
  content = content.replace(copiesOld, copiesNew);
  console.log('Updated getAvailableCopies in deckbuilder');
} else if (content.includes(copiesOld.replace(/\n/g, '\r\n'))) {
  content = content.replace(copiesOld.replace(/\n/g, '\r\n'), copiesNew.replace(/\n/g, '\r\n'));
  console.log('Updated getAvailableCopies in deckbuilder (CRLF)');
}

// 5. Update HTML Set Filter buttons to include Set 0
const htmlFilterOld = `<div class="type-pill-btn set-pill-btn active" id="filter-set-all" onclick="setSetFilter('all')">Tutti i Set</div>
          <div class="type-pill-btn set-pill-btn" id="filter-set-alpha" onclick="setSetFilter('α')">Set α</div>
          <div class="type-pill-btn set-pill-btn" id="filter-set-beta" onclick="setSetFilter('β')">Set β</div>`;

const htmlFilterNew = `<div class="type-pill-btn set-pill-btn active" id="filter-set-all" onclick="setSetFilter('all')">Tutti i Set</div>
          <div class="type-pill-btn set-pill-btn" id="filter-set-0" onclick="setSetFilter('0')">Set 0 (Monolito)</div>
          <div class="type-pill-btn set-pill-btn" id="filter-set-alpha" onclick="setSetFilter('α')">Set α</div>
          <div class="type-pill-btn set-pill-btn" id="filter-set-beta" onclick="setSetFilter('β')">Set β</div>`;

if (content.includes(htmlFilterOld)) {
  content = content.replace(htmlFilterOld, htmlFilterNew);
  console.log('Updated set filter HTML buttons');
} else if (content.includes(htmlFilterOld.replace(/\n/g, '\r\n'))) {
  content = content.replace(htmlFilterOld.replace(/\n/g, '\r\n'), htmlFilterNew.replace(/\n/g, '\r\n'));
  console.log('Updated set filter HTML buttons (CRLF)');
}

// 6. Update setSetFilter function
const setFilterOld = `const targetId = 'filter-set-' + (val === 'α' ? 'alpha' : (val === 'β' ? 'beta' : 'all'));`;
const setFilterNew = `const targetId = 'filter-set-' + (val === '0' ? '0' : (val === 'α' ? 'alpha' : (val === 'β' ? 'beta' : 'all')));`;

if (content.includes(setFilterOld)) {
  content = content.replace(setFilterOld, setFilterNew);
  console.log('Updated setSetFilter function');
}

fs.writeFileSync('index.html', content, 'utf8');
fs.writeFileSync('crownfall.html', content, 'utf8');
console.log('Synchronized index.html and crownfall.html');
