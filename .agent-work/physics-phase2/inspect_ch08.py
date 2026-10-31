import json

with open('.agent-work/physics-phase2/extracted/ch08.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

print(f"Ch 8 has {len(data['pages'])} pages.")
for p in data['pages']:
    txt = p['text']
    tp = p['textbook_page']
    lines = [l.strip() for l in txt.split('\n') if l.strip()]
    header = lines[0] if lines else ''
    print(f"P.{tp}: {header[:60]} | Lines: {len(lines)}")
