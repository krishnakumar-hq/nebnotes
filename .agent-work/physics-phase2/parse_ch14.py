with open('.agent-work/physics-phase2/ch14_dump.txt', 'r', encoding='utf-8') as f:
    text = f.read()

# Let's inspect exercise section
idx = text.find('=== CHAPTER 14 EXERCISE PAGES')
ex_text = text[idx:]

lines = ex_text.split('\n')
for i, line in enumerate(lines):
    line_s = line.strip()
    if any(line_s.startswith(f"{n}.") for n in range(1, 30)) or 'ANSWERS' in line_s.upper() or 'QN' in line_s:
        print(f"L{i}: {line_s[:100].encode('ascii', 'replace').decode('ascii')}")
