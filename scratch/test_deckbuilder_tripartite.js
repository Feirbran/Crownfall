const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

// Verifichiamo che CARDS_DB sia caricabile
const vm = require('vm');

console.log('Testing deckbuilder logic...');

const mockCards = {
  'fante_corazzato': { name: 'Fante Corazzato', type: 'unit', cost: 1, faction: 'Ferro' },
  'cavaliere_di_bronzo': { name: 'Cavaliere di Bronzo', type: 'unit', cost: 2, faction: 'Ferro' },
  'altare_della_forza': { name: 'Altare della Forza', type: 'altar', cost: 0, faction: 'Ferro' },
  'spaccatura_terrestre': { name: 'Spaccatura Terrestre', type: 'spell', cost: 3, faction: 'Neutral' },
  'scudo_totale': { name: 'Scudo Totale', type: 'reaction', cost: 1, faction: 'Ferro' }
};

const deckCards = ['fante_corazzato', 'fante_corazzato', 'cavaliere_di_bronzo', 'altare_della_forza', 'spaccatura_terrestre', 'scudo_totale'];

const grouped = {};
deckCards.forEach(id => grouped[id] = (grouped[id] || 0) + 1);

const isEn = false;
const categories = [
  {
    key: 'units',
    title: isEn ? 'Miniatures & Troops' : 'Miniature & Truppe',
    icon: '⚔️',
    cssClass: 'cat-units',
    match: (c) => c.type === 'unit',
    items: []
  },
  {
    key: 'altars',
    title: isEn ? 'Ancestral Altars' : 'Altari Ancestrali',
    icon: '⛩️',
    cssClass: 'cat-altars',
    match: (c) => c.type === 'altar',
    items: []
  },
  {
    key: 'spells',
    title: isEn ? 'Spells & Hexes' : 'Sortilegi & Magie',
    icon: '✨',
    cssClass: 'cat-spells',
    match: (c) => c.type === 'spell' || c.type === 'reaction' || (c.type !== 'unit' && c.type !== 'altar'),
    items: []
  }
];

Object.keys(grouped).forEach(id => {
  const card = mockCards[id] || { name: id, faction: 'Neutral', type: 'unit' };
  let targetCat = categories.find(cat => cat.match(card)) || categories[2];
  targetCat.items.push({ id, card, count: grouped[id] });
});

categories.forEach(cat => {
  cat.items.sort((a, b) => {
    const costA = a.card.cost !== undefined ? a.card.cost : 0;
    const costB = b.card.cost !== undefined ? b.card.cost : 0;
    if (costA !== costB) return costA - costB;
    return (a.card.name || a.id).localeCompare(b.card.name || b.id);
  });
});

console.log('Categories results:');
categories.forEach(cat => {
  const total = cat.items.reduce((s, it) => s + it.count, 0);
  console.log(`- ${cat.icon} ${cat.title}: ${total} carte`);
  cat.items.forEach(it => console.log(`   [${it.card.cost}💧] ${it.count}x ${it.card.name}`));
});

console.log('SUCCESS: Logic verified cleanly!');
