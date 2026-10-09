const fs = require('fs');

let content = fs.readFileSync('lore_tutorial_i18n.js', 'utf8');

// Replace the two Italian button labels
content = content.replace('📜 APRI IL DECKBUILDER', '📜 OPEN DECKBUILDER');
content = content.replace('⚔️ ENTRA NELLA BATTAGLIA', '⚔️ ENTER THE BATTLE');

// Append window and module exports if not already present
if (!content.includes('window.LORE_TUTORIAL_I18N')) {
  content += `\nif (typeof window !== 'undefined') {\n  window.LORE_TUTORIAL_I18N = LORE_TUTORIAL_I18N;\n}\nif (typeof module !== 'undefined' && module.exports) {\n  module.exports = { LORE_TUTORIAL_I18N };\n}\n`;
}

fs.writeFileSync('lore_tutorial_i18n.js', content, 'utf8');
console.log('Updated lore_tutorial_i18n.js successfully!');
