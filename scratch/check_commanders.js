const fs = require('fs');
const cardsI18n = require('../cards_i18n.js');
const html = fs.readFileSync('index.html', 'utf8');

const match = html.match(/const COMMANDERS\s*=\s*\{([\s\S]*?)\n\s*\};/);
if (match) {
  const commObj = eval('({' + match[1] + '})');
  console.log('Commanders total:', Object.keys(commObj).length);
  for (const [id, c] of Object.entries(commObj)) {
    const hasName = cardsI18n.CARDS_I18N[c.name] ? cardsI18n.CARDS_I18N[c.name].name : 'MISSING';
    console.log(id, ':', c.name, '=>', hasName);
  }
} else {
  console.log('COMMANDERS not matched');
}
