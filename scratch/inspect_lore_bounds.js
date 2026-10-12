const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const regex = /LORE_TUTORIAL_I18N/g;
let m;
while ((m = regex.exec(html)) !== null) {
  console.log('--- FOUND AT INDEX', m.index, '---');
  console.log(html.slice(Math.max(0, m.index - 80), Math.min(html.length, m.index + 300)));
}
