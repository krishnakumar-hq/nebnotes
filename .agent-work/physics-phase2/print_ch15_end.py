with open('.agent-work/physics-phase2/ch15_dump.txt', 'r', encoding='utf-8') as f:
    text = f.read()

idx = text.find('=== CHAPTER 15 EXERCISE PAGES')
ex_text = text[idx:]

for i, line in enumerate(ex_text.split('\n')[70:], 70):
    print(f"L{i}: {line.strip()[:100].encode('ascii', 'replace').decode('ascii')}")
