with open('web/lib/dataStore.ts', 'r', encoding='utf-8') as f:
    text = f.read()

# Update getSubjects for applicableStreams
target_subjects = """        if (stream === 'general') {
          return isCompulsory;
        }
        // If subject has a specific stream (science or management), it MUST match the selected stream!
        if (s.stream && s.stream !== 'general' && s.stream !== stream) {
          return false;
        }"""

replacement_subjects = """        if (stream === 'general') {
          return isCompulsory;
        }
        if (s.applicableStreams && s.applicableStreams.includes(stream as StreamId)) {
          return true;
        }
        // If subject has a specific stream (science or management), it MUST match the selected stream!
        if (s.stream && s.stream !== 'general' && s.stream !== stream) {
          return false;
        }"""

assert target_subjects in text, "target_subjects not found"
text = text.replace(target_subjects, replacement_subjects, 1)

# Update getSubjectById
target_get_sub = "  getSubjectById: (id: string) => SUBJECTS.find((s) => s.id === id),"
replacement_get_sub = """  getSubjectById: (id: string) => {
    if (id === 'g11-mgmt-cs' || id === 'g11-cs') {
      return SUBJECTS.find((s) => s.id === 'g11-sci-cs');
    }
    return SUBJECTS.find((s) => s.id === id);
  },"""

assert target_get_sub in text, "target_get_sub not found"
text = text.replace(target_get_sub, replacement_get_sub, 1)

# Update getChaptersBySubject
target_chaps = """  getChaptersBySubject: (subjectId: string, unitNumber?: number) => {
    return CHAPTERS.filter((c) => {
      if (c.subjectId !== subjectId) return false;"""

replacement_chaps = """  getChaptersBySubject: (subjectId: string, unitNumber?: number) => {
    const targetSubjectId = (subjectId === 'g11-mgmt-cs' || subjectId === 'g11-cs') ? 'g11-sci-cs' : subjectId;
    return CHAPTERS.filter((c) => {
      if (c.subjectId !== targetSubjectId) return false;"""

assert target_chaps in text, "target_chaps not found"
text = text.replace(target_chaps, replacement_chaps, 1)

# Update getChapterById
target_ch_by_id = """    if (subjectId) {
      const found = CHAPTERS.find((c) => c.id === id && c.subjectId === subjectId);"""

replacement_ch_by_id = """    if (subjectId) {
      const targetSubjectId = (subjectId === 'g11-mgmt-cs' || subjectId === 'g11-cs') ? 'g11-sci-cs' : subjectId;
      const found = CHAPTERS.find((c) => c.id === id && c.subjectId === targetSubjectId);"""

assert target_ch_by_id in text, "target_ch_by_id not found"
text = text.replace(target_ch_by_id, replacement_ch_by_id, 1)

with open('web/lib/dataStore.ts', 'w', encoding='utf-8') as f:
    f.write(text)

print('Updated web/lib/dataStore.ts successfully')
