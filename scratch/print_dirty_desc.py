import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('scratch/dirty_descriptions.json', 'r', encoding='utf-8') as f:
    items = json.load(f)

print(f'Total dirty descriptions: {len(items)}')
for i, item in enumerate(items[:20]):
    print(f"{i:2d}: [{item['key']}]")
    print(f"    IT: {item['it_desc']}")
    print(f"    EN: {item['en_desc']}")
    print(f"    Found: {item['found']}")
