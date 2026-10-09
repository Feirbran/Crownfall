import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('scratch/dirty_names.json', 'r', encoding='utf-8') as f:
    items = json.load(f)

print(f'Total dirty names: {len(items)}')
for i, item in enumerate(items):
    print(f"{i:3d}: [{item['it']}] -> \"{item['current_en']}\" ({', '.join(item['found'])})")
