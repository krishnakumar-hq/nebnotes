with open('.agent-work/physics-phase2/ch13_exercise_clean.txt', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for i in range(140, len(lines)):
    print(f"L{i}: {lines[i].strip().encode('ascii', 'replace').decode('ascii')}")
