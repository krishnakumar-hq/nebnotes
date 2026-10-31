import json

data = json.load(open('.agent-work/physics-phase2/extracted/ch13.json', encoding='utf-8'))

with open('.agent-work/physics-phase2/ch13_examples_and_exercises.txt', 'w', encoding='utf-8') as out:
    out.write("=== WORKOUT EXAMPLES ===\n")
    for p in data['pages']:
        txt = p['text']
        if 'Workout Example' in txt:
            out.write(f"\n--- Page {p['textbook_page']} ---\n")
            out.write(txt)

    out.write("\n\n=== EXERCISE SECTION ===\n")
    for p in data['pages']:
        if p['textbook_page'] >= 304:
            out.write(f"\n--- Page {p['textbook_page']} ---\n")
            out.write(p['text'])
