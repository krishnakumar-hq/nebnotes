with open('.agent-work/physics-phase2/ch17_dump.txt', 'r', encoding='utf-8') as f:
    text = f.read()

idx = text.find('=== CHAPTER 17 EXERCISE PAGES')
ex_text = text[idx:]

for i, line in enumerate(ex_text.split('\n')[110:], 110):
    print(f"L{i}: {line.strip()[:100].encode('ascii', 'replace').decode('ascii')}")
