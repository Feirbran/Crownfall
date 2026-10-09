import re

with open('scratch/lore_it_source.html', 'r', encoding='utf-8') as f:
    html = f.read()

# Find the start of lore-content-pane
m = re.search(r'<div class="lore-content-pane">([\s\S]*)', html)
if m:
    content = m.group(1)
    # cut before the closing </div> of pane-lore
    # find all sections
    sections = re.findall(r'<section class="lore-section" id="([^"]+)">([\s\S]*?)</section>', content)
    print(f'Total lore sections found: {len(sections)}')
    for sid, sbody in sections:
        title_m = re.search(r'<h2 class="lore-section-title">([^<]+)</h2>', sbody)
        title = title_m.group(1) if title_m else 'No title'
        print(f'  Section {sid}: {title} ({len(sbody)} chars)')
