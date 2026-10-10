with open('index.html', encoding='utf-8') as f:
    for i, line in enumerate(f):
        if 'id="pane-battle"' in line:
            print(f"{i+1}: {line.strip()[:100]}")
