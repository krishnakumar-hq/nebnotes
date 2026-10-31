import json

def dump_chapter(ch_num):
    path = f'.agent-work/physics-phase2/extracted/ch{ch_num:02d}.json'
    with open(path, 'r', encoding='utf-8') as f:
        data = json.load(f)
    out_path = f'.agent-work/physics-phase2/ch{ch_num:02d}_full.txt'
    with open(out_path, 'w', encoding='utf-8') as out:
        for p in data['pages']:
            out.write(f"=== PAGE {p['textbook_page']} ===\n")
            out.write(p['text'] + '\n\n')
    print(f"Dumped Ch {ch_num} to {out_path}")

for ch in range(8, 14):
    dump_chapter(ch)
