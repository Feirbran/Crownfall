const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');

// Check selectors in index.html
const selectorsToCheck = [
  '#btn-rite-p1',
  '#btn-hud-p2-grave',
  '#btn-hud-p2-deck',
  '#btn-hud-p1-deck',
  '#btn-hud-p1-grave',
  '.btn-log-toggle',
  '#pane-deck',
  '#arena-search',
  '#btn-save-deck',
  '#btn-autocomplete-deck',
  '#btn-clear-deck',
  '#btn-export-deck',
  '#btn-import-deck',
  '#battle-end-overlay .bem-actions button',
  '#pane-auth .auth-links a',
  '#pane-packs .shop-box-card button',
  '#bpm-subtitle',
  '#bpm-badge-my-grave',
  '#bpm-badge-opp-grave',
  '#bpm-badge-opp-deck'
];

selectorsToCheck.forEach(sel => {
  const cleanId = sel.replace(/[#.]/g, '').split(' ')[0];
  console.log(`Checking "${sel}": present in HTML?`, html.includes(cleanId));
});
