import json

data = json.load(open('.agent-work/physics-phase2/extracted/ch16.json', encoding='utf-8'))
for p in data['pages']:
    for line in p['text'].split('\n'):
        if any(k in line for k in ['Example', 'Workout', 'Solution:', 'Q.']):
            print(f"P{p['textbook_page']}: {line.strip()[:100].encode('ascii', 'replace').decode('ascii')}")
