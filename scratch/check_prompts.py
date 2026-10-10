import json, random

with open('scratch/card_prompts_manifest.json', 'r', encoding='utf-8') as f:
    m = json.load(f)

items = list(m.items())
random.seed(42)
for k, v in random.sample(items, 6):
    print(f"[{v.get('faction')}] {k} -> {v.get('filename')}")
    print(f"  Prompt: {v.get('prompt')}\n")
