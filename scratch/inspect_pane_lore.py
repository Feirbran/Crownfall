import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('scratch/lore_it_source.html', 'r', encoding='utf-8') as f:
    text = f.read()

# Extract innerHTML of lore-content-pane
m = re.search(r'<div class="lore-content-pane">([\s\S]*)', text)
if m:
    content = m.group(1)
    # The container ends with </div> before pane-lore closes
    # Print the top-level structure
    print("Content length:", len(content))
