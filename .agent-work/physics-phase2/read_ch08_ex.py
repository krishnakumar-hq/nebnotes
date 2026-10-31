with open('.agent-work/physics-phase2/ch08_full.txt', 'r', encoding='utf-8') as f:
    lines = f.readlines()

in_ex = False
with open('.agent-work/physics-phase2/ch08_ex_dump.txt', 'w', encoding='utf-8') as out:
    for line in lines:
        if 'PAGE 199' in line:
            in_ex = True
        if in_ex:
            out.write(line)

print("Saved ch08_ex_dump.txt")
