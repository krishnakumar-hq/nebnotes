with open('.agent-work/physics-phase2/ch09_full.txt', 'r', encoding='utf-8') as f:
    text = f.read()

# Find exercise and sample questions
with open('.agent-work/physics-phase2/ch09_details.txt', 'w', encoding='utf-8') as out:
    for line in text.split('\n'):
        if any(keyword in line for keyword in ['Sample', 'Exercise', 'Answer', '9.', 'Activity', 'Fig']):
            out.write(line + '\n')

print("Saved ch09_details.txt")
