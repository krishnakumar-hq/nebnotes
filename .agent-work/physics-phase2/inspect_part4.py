with open('.agent-work/physics-phase2/ch13_examples_and_exercises.txt', 'r', encoding='utf-8') as f:
    text = f.read()

part4 = text.split('Workout Example')[-1]
for line in part4.split('\n'):
    line_s = line.strip()
    if line_s.startswith('Q.') or line_s.startswith('Solution:'):
        print("-->", line_s.encode('ascii', 'replace').decode('ascii'))
