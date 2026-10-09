const fs = require('fs');
const path = require('path');
const rawCards = JSON.parse(fs.readFileSync(path.join(__dirname, 'raw_cards.json'), 'utf8'));

// Build dictionary of all 560 card names
// Let's create an automated builder that produces clean, authentic Dark Fantasy English names
const EXACT_NAMES = {
  // We can populate and refine all names cleanly
};
console.log('Total cards to name:', rawCards.length);
