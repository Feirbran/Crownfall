import json
import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('scratch/all_560_cards_dump.json', 'r', encoding='utf-8') as f:
    cards = json.load(f)

# List of common Italian words that should NEVER appear in an English description
bad_words = [
    'quando', 'infligge', 'danno', 'danni', 'nemico', 'nemici', 'alleato', 'alleati',
    'turno', 'turni', 'subisce', 'subiscono', 'bersaglio', 'bersagli', 'muove', 'muovono',
    'ottieni', 'ottengono', 'pesca', 'pescare', 'casella', 'caselle', 'altare', 'altari',
    'spacca', 'corazza', 'armatura', 'spinge', 'spinto', 'spinta', 'urto', 'voragine',
    'mischia', 'gittata', 'contrattacco', 'allungo', 'presidio', 'morte', 'entra', 'gioco',
    'mano', 'mazzo', 'grimorio', 'cimitero', 'sangue', 'monete', 'sacrifica', 'sacrificio',
    'blocco', 'muro', 'struttura', 'truppa', 'truppe', 'unità', 'cura', 'ripara', 'ripristina',
    'scarta', 'distrugge', 'distrutto', 'conferisce', 'rimuove', 'azzera', 'riduce', 'primo',
    'secondo', 'prossimo', 'proprio', 'costo', 'guscio', 'scambia', 'guadagna', 'attivazione',
    'anziché', 'consente', 'schierare', 'passi', 'passo', 'segnalini', 'segnalino', 'della',
    'delle', 'degli', 'dello', 'dei', 'del', 'dal', 'dalla', 'dallo', 'dai', 'dagli', 'dalle',
    'nel', 'nella', 'nello', 'nei', 'negli', 'nelle', 'sul', 'sulla', 'sullo', 'sui', 'sugli',
    'sulle', 'colpisce', 'colpito', 'colpita', 'ignora', 'ignori', 'questo', 'questa', 'questi',
    'queste', 'qualsiasi', 'ciascun', 'ciascuno', 'ciascuna', 'ognuno', 'ognuna', 'ogni',
    'oppure', 'invece', 'mentre', 'dopo', 'prima', 'durante', 'fino', 'verso', 'contro',
    'attorno', 'dietro', 'avanti', 'indietro', 'sinistra', 'destra', 'stessa', 'stesso'
]

clean_count = 0
dirty_cards = []

for c in cards:
    desc = c['desc_en'].lower()
    words = re.findall(r'[a-zA-ZàèéìòùÀÈÉÌÒÙ]+', desc)
    found = [w for w in words if w in bad_words]
    if not found:
        clean_count += 1
    else:
        dirty_cards.append({
            'key': c['it'],
            'it_desc': c['desc_it'],
            'en_desc': c['desc_en'],
            'found': found
        })

print(f'Total cards: {len(cards)}')
print(f'Clean descriptions: {clean_count}')
print(f'Dirty descriptions: {len(dirty_cards)}')
with open('scratch/dirty_descriptions.json', 'w', encoding='utf-8') as f:
    json.dump(dirty_cards, f, indent=2, ensure_ascii=False)
print('Saved dirty_descriptions.json')
