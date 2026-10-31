with open('.agent-work/physics-phase2/ch15_dump.txt', 'r', encoding='utf-8') as f:
    text = f.read()

import re
matches = text.split('Workout Example')
print(f"Total parts: {len(matches)}")
for i, m in enumerate(matches[1:], 1):
    print(f"\n--- PART {i} ---")
    lines = [l.strip() for l in m.split('\n') if l.strip()]
    for l in lines[:15]:
        print(" ", l.encode('ascii', 'replace').decode('ascii'))
