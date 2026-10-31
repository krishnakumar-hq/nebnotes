import json

data = json.load(open('.agent-work/physics-phase2/extracted/ch13.json', encoding='utf-8'))
for p in data['pages']:
    for line in p['text'].split('\n'):
        if any(w in line.lower() for w in ['answer key', 'answers', 'mcq key', 'mcqs:']):
            print(f"P{p['textbook_page']}: {line.strip().encode('ascii', 'replace').decode('ascii')}")
