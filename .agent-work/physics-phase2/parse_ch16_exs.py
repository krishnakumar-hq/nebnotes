with open('.agent-work/physics-phase2/ch16_dump.txt', 'r', encoding='utf-8') as f:
    text = f.read()

parts = text.split('Workout Example')
print(f"Total parts: {len(parts)}")
for i, p in enumerate(parts[1:], 1):
    print(f"\n--- PART {i} ---")
    lines = [l.strip() for l in p.split('\n') if l.strip()]
    for l in lines[:15]:
        print(" ", l.encode('ascii', 'replace').decode('ascii'))
