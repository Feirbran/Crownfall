const fs = require('fs');

const code = fs.readFileSync('scratch/current_apply_language.js', 'utf8');

console.log('Current applyLanguage size:', code.length);

// Elements to check
const checks = [
  'btn-rite-p1',
  'btn-log-toggle',
  'btn-hud-p2-grave',
  'btn-hud-p2-deck',
  'filter-type-all',
  'filter-type-altar',
  'filter-type-unit',
  'filter-type-spell',
  'filter-set-all',
  'arena-search',
  'promptCreateDeck',
  'tut-deckbuilding',
  'tray-analytics-box',
  'tray-commander-banner',
  'tray-footer-actions',
  'bpm-tab-my-deck',
  'bpm-tab-my-grave',
  'bpm-tab-opp-grave',
  'bpm-tab-opp-deck',
  'bpm-f-all',
  'bpm-search',
  'shop-box-card',
  'battle-end-overlay'
];

checks.forEach(c => {
  console.log(`Checking "${c}":`, code.includes(c));
});
