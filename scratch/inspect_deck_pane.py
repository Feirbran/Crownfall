with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

idx = content.find('id="pane-deck"')
print("Found at index:", idx)
if idx != -1:
    print(content[idx:idx+2500].encode('ascii', 'replace').decode())
