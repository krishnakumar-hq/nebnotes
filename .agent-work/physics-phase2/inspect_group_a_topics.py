import re

def summarize_all():
    with open('.agent-work/physics-phase2/group_a_breakdown.txt', 'w', encoding='utf-8') as out:
        for ch in range(8, 14):
            with open(f'.agent-work/physics-phase2/ch{ch:02d}_full.txt', 'r', encoding='utf-8') as f:
                text = f.read()
            
            pages = text.split('=== PAGE ')
            out.write(f"\n=======================================================\n")
            out.write(f"CHAPTER {ch} DETAILED OUTLINE\n")
            out.write(f"=======================================================\n")
            
            for p in pages[1:]:
                p_num = p.split(' ===')[0]
                lines = [l.strip() for l in p.split('\n') if l.strip()]
                hdgs = [l for l in lines if re.match(r'^(?:\d+\.\d+|Activity|Project|Sample|Exercise|Answer)', l)]
                out.write(f"Page {p_num}: {hdgs}\n")

summarize_all()
print("Saved group_a_breakdown.txt")
