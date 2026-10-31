with open('.agent-work/physics-phase2/ch14_dump.txt', 'r', encoding='utf-8') as f:
    text = f.read()

import re
matches = re.findall(r'(?:workout\s+example|example\s+\d+|example:)(?:[^\n]+\n){1,15}', text, re.IGNORECASE)
for m in matches:
    print("--> MATCH:")
    print(m.encode('ascii', 'replace').decode('ascii'))
