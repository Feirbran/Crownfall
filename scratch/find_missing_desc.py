import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('scratch/dirty_descriptions.json', 'r', encoding='utf-8') as f:
    dirty = json.load(f)

from build_desc_translations import DESC_TRANSLATIONS

missing = [d['key'] for d in dirty if d['key'] not in DESC_TRANSLATIONS]
print(f'Missing {len(missing)} keys:')
for m in missing:
    d_obj = next(d for d in dirty if d['key'] == m)
    print(f"[{m}]")
    print(f"  IT: {d_obj['it_desc']}")
    print(f"  EN: {d_obj['en_desc']}")
