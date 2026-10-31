import re

with open('.agent-work/physics-phase2/ch13_examples_and_exercises.txt', 'r', encoding='utf-8') as f:
    text = f.read()

# Let's find sections under "Workout Example"
parts = text.split('Workout Example')
print(f"Total parts: {len(parts)}")
for i, part in enumerate(parts[1:], 1):
    print(f"\n--- WORKOUT EXAMPLE PART {i} ---")
    lines = [l.strip() for l in part.split('\n') if l.strip()]
    for line in lines[:15]:
        print("  ", line.encode('ascii', 'replace').decode('ascii'))
