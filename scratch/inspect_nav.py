with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

idx = content.find("showPaneDirect('deck')")
if idx != -1:
    print(content[idx-300:idx+300].encode('ascii', 'replace').decode())
else:
    print("Not found")
