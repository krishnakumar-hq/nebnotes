import json

data = json.load(open('.agent-work/physics-phase2/extracted/ch13.json', encoding='utf-8'))
for p in data['pages']:
    if p['textbook_page'] in [304, 305]:
        print(f"=== PAGE {p['textbook_page']} ===")
        print(p['text'].encode('ascii', 'replace').decode('ascii'))
