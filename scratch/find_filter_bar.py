with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

for i, line in enumerate(content.splitlines()):
    if 'arena-filter-bar' in line:
        print(f"{i+1}: {line.strip()[:100]}")
