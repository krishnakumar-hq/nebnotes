import { useEffect } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';

export default function LegacyNotesRedirect() {
  const router = useRouter();
  const { gradeId, subjectId, chapterId } = useLocalSearchParams<{
    gradeId?: string;
    subjectId?: string;
    chapterId?: string;
  }>();

  useEffect(() => {
    if (subjectId && chapterId) {
      router.replace({ pathname: '/chapter', params: { subjectId, chapterId } });
    } else if (subjectId) {
      router.replace({ pathname: '/subject', params: { subjectId } });
    } else if (gradeId) {
      router.replace({ pathname: '/grade', params: { gradeId } });
    } else {
      router.replace('/explore');
    }
  }, [gradeId, subjectId, chapterId]);

  return null;
}
