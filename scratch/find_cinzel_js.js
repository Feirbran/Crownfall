const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const idx = html.indexOf("font-family:'Cinzel'");
if (idx !== -1) {
  console.log(html.slice(idx - 50, idx + 100));
} else {
  console.log('Not found with that exact query, searching Cinzel in JS...');
  const idx2 = html.indexOf('renderAdminAlphaKeysTable');
  console.log(html.slice(idx2, idx2 + 1500));
}
