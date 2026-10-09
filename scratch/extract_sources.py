with open('index.html', 'r', encoding='utf-8') as f:
    html = f.read()

lore_start = html.find('id="pane-lore"')
lore_end = html.find('id="pane-tutorial"')
tut_end = html.find('id="pane-home"')

lore_it = html[lore_start:lore_end]
tut_it = html[lore_end:tut_end]

print('lore_it length in index.html:', len(lore_it))
print('tut_it length in index.html:', len(tut_it))

with open('scratch/lore_it_source.html', 'w', encoding='utf-8') as f:
    f.write(lore_it)

with open('scratch/tut_it_source.html', 'w', encoding='utf-8') as f:
    f.write(tut_it)

print('Saved lore_it_source.html and tut_it_source.html')
