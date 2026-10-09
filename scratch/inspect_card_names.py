import json
import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('scratch/all_560_cards_dump.json', 'r', encoding='utf-8') as f:
    cards = json.load(f)

# Italian prepositions, articles, adjectives, or nouns that often linger in card names
it_name_words = [
    'di', 'da', 'del', 'della', 'dello', 'dei', 'degli', 'delle', 'in', 'con', 'su', 'per', 'tra', 'fra',
    'il', 'lo', 'la', 'i', 'gli', 'le', 'un', 'uno', 'una',
    'vivente', 'fuso', 'picchieri', 'trincea', 'corazzato', 'brocchiero', 'presidio', 'porte', 'porta',
    'alabardiere', 'giurata', 'giurato', 'ferriere', 'breccia', 'spaccagranito', 'semovente', 'ghisa',
    'improvvisata', 'avanzata', 'forzata', 'scudi', 'spiazzante', 'terrestre', 'incrociati', 'carogna',
    'rianimata', 'rianimatore', 'sepolcrale', 'minore', 'funebre', 'ossa', 'rianimazione', 'macabro',
    'piastre', 'urgenza', 'istantanea', 'acciaio', 'eterea', 'pungolatore', 'nocchiero', 'celeste',
    'origine', 'tassa', 'censore', 'incatenato', 'decima', 'cerusico', 'senza', 'volto', 'interdizione',
    'giuramento', 'legge', 'inappellabile', 'inquisitorio', 'immediato', 'randagio', 'tagliagole',
    'reclutato', 'cavallo', 'mendicante', 'solitario', 'archivio', 'selvatica', 'condottiero', 'falso',
    'tettonico', 'ruggito', 'pietrificazione', 'tumulo', 'larvone', 'infetto', 'urlante', 'putrido',
    'necro', 'contagio', 'trazione', 'sfasante', 'deviazione', 'dogmatico', 'decreto', 'verdetto',
    'puntone', 'trivella', 'sismica', 'sfondato', 'piedi', 'tagliaborse', 'carrettiere', 'scelto',
    'ombra', 'assalto', 'cenerine', 'calde', 'spente', 'spento', 'notte', 'cieco', 'cieca', 'caduti',
    'cenere', 'braci', 'macerie', 'rovina', 'fiamme', 'fiammata', 'abisso', 'voragine', 'profondo',
    'fonditore', 'scavatore', 'forgia', 'martellata', 'tempra', 'saldata', 'patto'
]

dirty_names = []
clean_names = []

for c in cards:
    name_tokens = [w.lower() for w in re.findall(r'[a-zA-ZàèéìòùÀÈÉÌÒÙ\']+', c['en'])]
    found = [w for w in name_tokens if w in it_name_words or w.strip("'") in it_name_words]
    # Also check if en === it
    if c['en'] == c['it'] or found:
        dirty_names.append({
            'it': c['it'],
            'current_en': c['en'],
            'found': found if found else ['IDENTICAL_NAME']
        })
    else:
        clean_names.append(c)

print(f'Total cards: {len(cards)}')
print(f'Clean names: {len(clean_names)}')
print(f'Dirty names: {len(dirty_names)}')
with open('scratch/dirty_names.json', 'w', encoding='utf-8') as f:
    json.dump(dirty_names, f, indent=2, ensure_ascii=False)
print('Saved dirty_names.json')
