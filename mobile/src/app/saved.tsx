import { useRouter } from 'expo-router';
import { SavedScreen } from '../screens/SavedScreen';
import { mobileStore } from '../store';

// Resolves a saved resource ID → route parameters
// Resource ID patterns in mobileStore:
//   notes   → "note-{subjectId}-c{nn}"  e.g. "note-g12-sci-physics-c01"
//             or simpler: "note-{chapterId}"  e.g. "note-g12-phy-c01"
//   solution→ "q-{gradeId}-{subjectCode}-{idx}" e.g. "q-g12-phy-02"
function resolveRoute(resourceId: string, type: string): {
  pathname: string;
  params: Record<string, string>;
} | null {
  if (type === 'notes' || type === 'note') {
    // Try to find the actual chapter note in the store so we can pass real params
    const allSubjects = mobileStore.getSubjects();
    for (const subject of allSubjects) {
      const chapters = mobileStore.getChapters(subject.id);
      for (const chapter of chapters) {
        const noteId = `note-${chapter.id}`;
        if (noteId === resourceId || chapter.id === resourceId) {
          return {
            pathname: '/notes',
            params: {
              subjectId: subject.id,
              gradeId: subject.grade,
              chapterId: chapter.id,
            },
          };
        }
      }
    }
    // Fallback: try to parse the ID directly
    // Expected format: note-g12-phy-c01
    const parts = resourceId.replace(/^note-/, '').split('-');
    if (parts.length >= 3) {
      const gradeId = parts[0]; // "g12"
      return {
        pathname: '/notes',
        params: {
          gradeId,
          resourceId,
        },
      };
    }
    return { pathname: '/notes', params: { resourceId } };
  }

  if (type === 'solution' || type === 'quiz' || type === 'mcq') {
    // Try to match a question in the store
    const questions = mobileStore.getQuestions().filter(
      (q) => q.id === resourceId || `q-${q.id}` === resourceId
    );
    if (questions.length > 0) {
      const q = questions[0];
      return {
        pathname: '/quiz',
        params: {
          subjectId: q.subjectId,
          gradeId: q.grade || '',
          questionId: q.id,
        },
      };
    }
    // Fallback parse: q-g12-phy-02
    const parts = resourceId.replace(/^q-/, '').split('-');
    if (parts.length >= 2) {
      const gradeId = parts[0];
      return {
        pathname: '/quiz',
        params: { gradeId, resourceId },
      };
    }
    return { pathname: '/quiz', params: { resourceId } };
  }

  return null;
}

export default function Saved() {
  const router = useRouter();

  const handleOpenResource = (resourceId: string, type: string) => {
    const route = resolveRoute(resourceId, type);
    if (route) {
      router.push({ pathname: route.pathname as any, params: route.params });
    }
    // If unresolvable, tab stays — no crash, no silent failure
  };

  return <SavedScreen onOpenResource={handleOpenResource} onOpenDownloads={() => router.push('/downloads')} />;
}
