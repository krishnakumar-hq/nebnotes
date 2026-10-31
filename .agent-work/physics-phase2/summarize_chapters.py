import json, re

for ch in range(8, 27):
    path = f'.agent-work/physics-phase2/extracted/ch{ch:02d}.json'
    with open(path, 'r', encoding='utf-8') as f:
        data = json.load(f)
    
    pages = data['pages']
    title = data['title']
    print(f"=== Chapter {ch}: {title} ({data['start_page']}–{data['end_page']}) | Pages: {len(pages)} ===")
    
    # Check for exercises in pages
    for p in pages:
        txt = p['text']
        if 'Exercise' in txt or 'EXERCISE' in txt:
            print(f"  [Exercise header found on p. {p['textbook_page']}]")
