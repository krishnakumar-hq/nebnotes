import re

chapters = [
    (8, 'Elasticity', 184, 207),
    (9, 'Heat and Temperature', 208, 221),
    (10, 'Thermal Expansion', 222, 245),
    (11, 'Quantity of Heat', 246, 269),
    (12, 'Rate of Heat Flow', 270, 288),
    (13, 'Ideal Gas', 289, 306),
    (14, 'Reflection at Curved Mirror', 307, 318),
    (15, 'Refraction at Plane Surfaces', 319, 335),
    (16, 'Refraction Through Prisms', 336, 344),
    (17, 'Lens', 345, 363),
    (18, 'Dispersion', 364, 377),
    (19, 'Electric Charges', 378, 386),
    (20, 'Electric Field', 387, 402),
    (21, 'Electric Potential', 403, 415),
    (22, 'Capacitors', 416, 430),
    (23, 'D.C. Circuits', 431, 458),
    (24, 'Nuclear Physics', 459, 486),
    (25, 'Energy Levels', 487, 495),
    (26, 'Solids', 496, 516),
]

with open('.agent-work/physics-phase2/exercise_scan.txt', 'w', encoding='utf-8') as out:
    for ch_num, title, sp, ep in chapters:
        path = f'.agent-work/physics-phase2/ch{ch_num:02d}_full.txt'
        with open(path, 'r', encoding='utf-8') as f:
            text = f.read()
        
        out.write(f"\n=========================================\n")
        out.write(f"CHAPTER {ch_num}: {title} (pp. {sp}–{ep})\n")
        out.write(f"=========================================\n")
        
        # Look for Exercise / Exercises
        pos = -1
        for match in re.finditer(r'(?:^|\n)\s*(?:Exercise|EXERCISE)\b', text):
            pos = match.start()
        
        if pos != -1:
            ex_text = text[pos:]
            # Look for Answer to Multiple Choice Questions
            ans_m = re.search(r'Answer(s)? to (?:the )?Multiple Choice.*?(?=\n\s*(?:[A-Z][a-z]+|\Z))', ex_text, re.IGNORECASE | re.DOTALL)
            if ans_m:
                out.write(f"Answer Key: {ans_m.group(0)[:200]}\n")
            
            # Find all question headers in ex_text
            lines = ex_text.split('\n')
            q_lines = [l.strip() for l in lines if re.match(r'^\d+\.', l.strip())]
            out.write(f"Total numbered questions detected: {len(q_lines)}\n")
            out.write(f"Questions: {', '.join([q[:30] for q in q_lines[:15]])} ...\n")
        else:
            out.write("No 'Exercise' section found directly.\n")

print("Saved exercise_scan.txt")
