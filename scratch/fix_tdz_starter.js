const fs = require('fs');

let content = fs.readFileSync('index.html', 'utf8');

// Remove starterPoolDefinition from where it was placed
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

content = content.replace(starterPoolDefinition, '');

// Place it before const CARDS_DB = {};
const cardsDbAnchor = 'const CARDS_DB = {};';
content = content.replace(cardsDbAnchor, starterPoolDefinition + '\n    ' + cardsDbAnchor);
console.log('Moved STARTER_BASE_POOL before CARDS_DB');

fs.writeFileSync('index.html', content, 'utf8');
fs.writeFileSync('crownfall.html', content, 'utf8');
console.log('Synchronized index.html and crownfall.html');
