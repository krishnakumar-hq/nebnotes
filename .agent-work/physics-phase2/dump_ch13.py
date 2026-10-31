import json

data = json.load(open('.agent-work/physics-phase2/extracted/ch13.json', encoding='utf-8'))

with open('.agent-work/physics-phase2/ch13_dump.txt', 'w', encoding='utf-8') as out:
    out.write("=== EXAMPLES ===\n")
    for p in data['pages']:
        for line in p['text'].split('\n'):
            if 'example' in line.lower() or 'worked example' in line.lower():
                out.write(f"P{p['textbook_page']}: {line.strip()}\n")

    out.write("\n=== PAGES 304 to 306 FULL TEXT ===\n")
    for p in data['pages']:
        if p['textbook_page'] >= 304:
            out.write(f"\n--- Page {p['textbook_page']} ---\n")
            out.write(p['text'])
            out.write("\n")
