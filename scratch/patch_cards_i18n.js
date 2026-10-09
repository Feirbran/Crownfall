const fs = require('fs');

let content = fs.readFileSync('cards_i18n.js', 'utf8');

if (!content.includes('window.CARDS_I18N')) {
  content += `\nif (typeof window !== 'undefined') {\n  window.CARDS_I18N = CARDS_I18N;\n}\nif (typeof module !== 'undefined' && module.exports) {\n  module.exports = { CARDS_I18N };\n}\n`;
  fs.writeFileSync('cards_i18n.js', content, 'utf8');
  console.log('Appended window/module export to cards_i18n.js');
} else {
  console.log('Already present in cards_i18n.js');
}
