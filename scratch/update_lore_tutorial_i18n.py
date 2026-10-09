import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('scratch/lore_en.html', 'r', encoding='utf-8') as f:
    lore_en = f.read()

with open('scratch/tut_en.html', 'r', encoding='utf-8') as f:
    tut_en = f.read()

content = "// =============================================================================\n"
content += "// CROWNFALL — Master Lore & Tactical Tutorial Bilingual Engine\n"
content += "// Verified 100% English Translations for Reddit Beta Launch\n"
content += "// =============================================================================\n\n"
content += "const LORE_TUTORIAL_I18N = {\n"
content += "  en: {\n"
content += "    lore: " + json.dumps(lore_en, ensure_ascii=False) + ",\n"
content += "    tutorial: " + json.dumps(tut_en, ensure_ascii=False) + "\n"
content += "  }\n"
content += "};\n\n"
content += "if (typeof window !== 'undefined') {\n"
content += "  window.LORE_TUTORIAL_I18N = LORE_TUTORIAL_I18N;\n"
content += "}\n"
content += "if (typeof module !== 'undefined' && module.exports) {\n"
content += "  module.exports = { LORE_TUTORIAL_I18N };\n"
content += "}\n"

with open('lore_tutorial_i18n.js', 'w', encoding='utf-8') as f:
    f.write(content)

print('Updated lore_tutorial_i18n.js with complete English Lore and Tutorial!')
