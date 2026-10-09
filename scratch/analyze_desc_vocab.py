import json
import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('scratch/all_560_cards_dump.json', 'r', encoding='utf-8') as f:
    cards = json.load(f)

# Collect all Italian descriptions
all_desc = [c['desc_it'] for c in cards]

# Tokenize Italian words
words = {}
for d in all_desc:
    tokens = re.findall(r'[a-zA-ZàèéìòùÀÈÉÌÒÙ]+', d.lower())
    for t in tokens:
        words[t] = words.get(t, 0) + 1

# Sort by frequency
sorted_words = sorted(words.items(), key=lambda x: x[1], reverse=True)
print(f'Total unique words in Italian descriptions: {len(sorted_words)}')
print('Top 40 most frequent words:')
for w, cnt in sorted_words[:40]:
    print(f'  {w}: {cnt}')
