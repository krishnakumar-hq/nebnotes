import json, re, os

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

for ch_num, title, sp, ep in chapters:
    path = f'.agent-work/physics-phase2/extracted/ch{ch_num:02d}.json'
    with open(path, 'r', encoding='utf-8') as f:
        data = json.load(f)
    
    pages = data['pages']
    full_text = '\n'.join([f"=== PAGE {p['textbook_page']} ===\n" + p['text'] for p in pages])
    
    with open(f'.agent-work/physics-phase2/ch{ch_num:02d}_full.txt', 'w', encoding='utf-8') as out:
        out.write(full_text)

print("Dumped all 19 chapters to txt files.")
