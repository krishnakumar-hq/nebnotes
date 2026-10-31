with open('.agent-work/physics-phase2/ch13_exercise_clean.txt', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for i, line in enumerate(lines):
    line_s = line.strip()
    if 'ANSWERS' in line_s.upper() or 'KEY' in line_s.upper() or any(line_s.startswith(f"{n}.") for n in range(1, 28)):
        print(f"L{i}: {line_s[:100].encode('ascii', 'replace').decode('ascii')}")
