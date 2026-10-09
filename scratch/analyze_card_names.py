import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('scratch/all_560_cards_dump.json', 'r', encoding='utf-8') as f:
    cards = json.load(f)

print(f'Total cards: {len(cards)}')
# Let us inspect the types of names
# For instance, print 30 random card keys
for i in range(0, len(cards), 18):
    print(f"{i:3d}: {cards[i]['it']} -> (current en: {cards[i]['en']})")
