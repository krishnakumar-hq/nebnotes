import json

data = json.load(open('.agent-work/physics-phase2/extracted/ch14.json', encoding='utf-8'))

for p in data['pages']:
    for line in p['text'].split('\n'):
        if 'Q.' in line or 'Example' in line or 'Solution:' in line:
            print(f"P{p['textbook_page']}: {line.strip()[:100].encode('ascii', 'replace').decode('ascii')}")
