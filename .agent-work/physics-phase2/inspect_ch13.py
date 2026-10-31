import json

data = json.load(open('.agent-work/physics-phase2/extracted/ch13.json', encoding='utf-8'))
print('Title:', data.get('title'))
print('Pages:', data.get('start_page'), 'to', data.get('end_page'))

for p in data['pages']:
    for line in p['text'].split('\n'):
        s = line.strip()
        if any(s.startswith(k) for k in ['13.', 'Example 13', 'EXAMPLE', 'Activity 13', 'Project 13']):
            print(f"P{p['textbook_page']}: {s[:80]}")
        elif 'EXERCISE' in s.upper():
            print(f"P{p['textbook_page']}: [EXERCISE] {s[:80]}")
