import re

with open('lore_tutorial_i18n.js', 'r', encoding='utf-8') as f:
    text = f.read()

# Find section headers in lore
sections = re.findall(r'<section class="lore-section" id="([^"]+)">[\s\S]*?<h2 class="lore-section-title">([^<]+)</h2>', text)
for s_id, s_title in sections:
    print(f'Lore section [{s_id}]: {s_title}')

tut_sections = re.findall(r'<section class="tutorial-section" id="([^"]+)">[\s\S]*?<h2 class="tutorial-section-title">([^<]+)</h2>', text)
for s_id, s_title in tut_sections:
    print(f'Tutorial section [{s_id}]: {s_title}')
