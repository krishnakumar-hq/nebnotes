with open('.agent-work/physics-phase2/ch13_examples_and_exercises.txt', 'r', encoding='utf-8') as f:
    text = f.read()

ex_idx = text.find('=== EXERCISE SECTION ===')
ex_text = text[ex_idx:]

with open('.agent-work/physics-phase2/ch13_exercise_clean.txt', 'w', encoding='utf-8') as out:
    out.write(ex_text)

print("Saved exercise section to .agent-work/physics-phase2/ch13_exercise_clean.txt")
