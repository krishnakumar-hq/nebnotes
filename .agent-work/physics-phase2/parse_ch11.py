with open('.agent-work/physics-phase2/ch11_full.txt', 'r', encoding='utf-8') as f:
    text = f.read()

with open('.agent-work/physics-phase2/ch11_details.txt', 'w', encoding='utf-8') as out:
    for line in text.split('\n'):
        if any(keyword in line for keyword in ['Sample', 'Exercise', 'Answer', '11.', 'Activity', 'Fig', 'Project']):
            out.write(line + '\n')

print("Saved ch11_details.txt")
