import json, re

for ch in range(9, 14):
    path = f'.agent-work/physics-phase2/ch{ch:02d}_full.txt'
    with open(path, 'r', encoding='utf-8') as f:
        text = f.read()
    
    # Find Exercise section
    pos = text.find('Exercise')
    if pos == -1: pos = text.find('EXERCISE')
    
    out_path = f'.agent-work/physics-phase2/ch{ch:02d}_ex_dump.txt'
    with open(out_path, 'w', encoding='utf-8') as out:
        if pos != -1:
            out.write(text[pos:])
        else:
            out.write("NO EXERCISE FOUND")
    print(f"Dumped Ch {ch} exercise to {out_path}")
