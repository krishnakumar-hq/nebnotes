import json

data = json.load(open('.agent-work/physics-phase2/extracted/ch13.json', encoding='utf-8'))

print("=== EXAMPLES ===")
for p in data['pages']:
    for line in p['text'].split('\n'):
        if 'example 13.' in line.lower() or 'example' in line.lower() and '13.' in line:
            print(f"P{p['textbook_page']}: {line.strip()[:100]}")

print("\n=== EXERCISES & MCQs ===")
for p in data['pages']:
    if p['textbook_page'] >= 304:
        print(f"\n--- Page {p['textbook_page']} ---")
        for line in p['text'].split('\n'):
            line_s = line.strip()
            if any(line_s.startswith(f"{i}.") for i in range(1, 40)) or 'ANSWERS' in line_s.upper() or 'KEY' in line_s.upper():
                print(f"  {line_s[:100]}")
