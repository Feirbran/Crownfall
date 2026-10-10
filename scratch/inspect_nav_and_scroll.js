const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');

// Find navbar markup
const navStart = html.indexOf('<nav') !== -1 ? html.indexOf('<nav') : html.indexOf('class="navbar"');
console.log('Nav search start pos:', navStart);

if (navStart !== -1) {
  console.log('--- NAVBAR SNIPPET ---');
  console.log(html.substring(navStart, navStart + 1200));
}

// Find scrollbars in CSS
const scrollMatches = [];
const lines = html.split('\n');
lines.forEach((l, idx) => {
  if (l.includes('overflow-y') || l.includes('overflow-x') || l.includes('scrollbar') || l.includes('overflow: auto') || l.includes('overflow: scroll')) {
    scrollMatches.push(`${idx + 1}: ${l.trim()}`);
  }
});

console.log('\n--- OVERFLOW / SCROLL CSS MATCHES (first 30) ---');
console.log(scrollMatches.slice(0, 30).join('\n'));
