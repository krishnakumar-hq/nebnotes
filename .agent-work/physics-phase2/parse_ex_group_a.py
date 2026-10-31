import re

for ch in range(9, 14):
    path = f'.agent-work/physics-phase2/ch{ch:02d}_ex_dump.txt'
    with open(path, 'r', encoding='utf-8') as f:
        text = f.read()
    
    print(f"=== CHAPTER {ch} EXERCISE SUMMARY ===")
    # Look for MCQs Answer Key
    ans_key_m = re.search(r'Answer(s)? to the Multiple Choice Questions.*?(?=\n\n|\n[A-Z]|\Z)', text, re.DOTALL | re.IGNORECASE)
    if ans_key_m:
        print("  Answer Key found:\n ", ans_key_m.group(0).replace('\n', ' ')[:150])
    
    # Count questions
    q_nums = re.findall(r'(\d+)\.\s+(?=[A-Z\(])', text)
    if q_nums:
        unique_nums = []
        for q in q_nums:
            if q not in unique_nums:
                unique_nums.append(q)
        print(f"  Questions detected ({len(unique_nums)}): {unique_nums[:15]} ... {unique_nums[-5:]}")
