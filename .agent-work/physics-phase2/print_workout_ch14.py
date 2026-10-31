with open('.agent-work/physics-phase2/ch14_dump.txt', 'r', encoding='utf-8') as f:
    text = f.read()

idx = text.find('Workout Examples:')
print(text[idx:idx+2500].encode('ascii', 'replace').decode('ascii'))
