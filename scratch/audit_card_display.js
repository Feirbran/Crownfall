const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const regexes = [
  /function renderHand\b[\s\S]*?^    \}/m,
  /function renderBoard\b[\s\S]*?^    \}/m,
  /function updateBoard\b[\s\S]*?^    \}/m,
  /function showHoverCard\b[\s\S]*?^    \}/m,
  /function openDeckModal\b[\s\S]*?^    \}/m,
  /function openGraveyardModal\b[\s\S]*?^    \}/m,
  /function renderPackOpening\b[\s\S]*?^    \}/m,
  /function revealNextPackCard\b[\s\S]*?^    \}/m,
  /function showCardPlayedBanner\b[\s\S]*?^    \}/m,
  /function triggerClashAnimation\b[\s\S]*?^    \}/m,
  /function renderActiveFieldCards\b[\s\S]*?^    \}/m,
];

regexes.forEach(r => {
  const m = html.match(r);
  if (m) {
    console.log('--- FOUND:', m[0].slice(0, 150), '... [len: ' + m[0].length + ']');
  } else {
    console.log('--- NOT MATCHED:', r);
  }
});
