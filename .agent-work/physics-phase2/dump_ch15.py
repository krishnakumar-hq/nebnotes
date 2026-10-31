import json

data = json.load(open('.agent-work/physics-phase2/extracted/ch15.json', encoding='utf-8'))

with open('.agent-work/physics-phase2/ch15_dump.txt', 'w', encoding='utf-8') as out:
    out.write("=== CHAPTER 15 WORKOUT EXAMPLES ===\n")
    for p in data['pages']:
        txt = p['text']
        if 'workout example' in txt.lower() or 'example' in txt.lower():
            out.write(f"\n--- Page {p['textbook_page']} ---\n")
            out.write(txt)

    out.write("\n\n=== CHAPTER 15 EXERCISE PAGES (333-335) ===\n")
    for p in data['pages']:
        if p['textbook_page'] >= 332:
            out.write(f"\n--- Page {p['textbook_page']} ---\n")
            out.write(p['text'])
