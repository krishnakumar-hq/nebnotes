import json

chapters = [14, 15, 16, 17, 18]

for ch in chapters:
    data = json.load(open(f'.agent-work/physics-phase2/extracted/ch{ch}.json', encoding='utf-8'))
    print(f"\n==========================================")
    print(f"CHAPTER {ch}: {data.get('title')}")
    print(f"Pages: {data.get('start_page')} to {data.get('end_page')} ({len(data['pages'])} pages)")
    print(f"==========================================")
    
    # Scan sections
    sections = []
    examples = []
    exercise_page = None
    for p in data['pages']:
        for line in p['text'].split('\n'):
            line_s = line.strip()
            if line_s.startswith(f"{ch}.") and len(line_s) < 80:
                sections.append((p['textbook_page'], line_s))
            if 'workout example' in line_s.lower() or 'example' in line_s.lower() and f"{ch}." in line_s:
                examples.append((p['textbook_page'], line_s))
            if 'exercise' in line_s.lower() and len(line_s) < 30 and not exercise_page:
                exercise_page = p['textbook_page']
                
    print(f"Detected {len(sections)} section headings:")
    for sp, st in sections[:8]:
        print(f"  P{sp}: {st}")
    if len(sections) > 8:
        print(f"  ... ({len(sections) - 8} more)")
    print(f"Detected {len(examples)} example references")
    print(f"Exercise starts around page: {exercise_page}")
