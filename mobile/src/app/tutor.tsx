import { useMemo } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { TutorScreen } from '../screens/TutorScreen';
import { mobileStore } from '../store';
import type { AiTutorMode } from '../services/aiTutor';

export default function TutorRoute() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    mode?: string;
    grade?: string;
    stream?: string;
    subjectId?: string;
    subjectName?: string;
    chapterId?: string;
    chapterTitle?: string;
  }>();

  const initialContext = useMemo(() => {
    if (!params.subjectId && !params.chapterId && !params.grade) return undefined;
    const excerpt = params.chapterId
      ? mobileStore.getChapterAiContext(params.chapterId, params.subjectId)
      : undefined;
    return {
      grade: params.grade,
      stream: params.stream,
      subjectId: params.subjectId,
      subjectName: params.subjectName,
      chapterId: params.chapterId,
      chapterTitle: params.chapterTitle,
      lessonExcerpt: excerpt,
    };
  }, [
    params.grade,
    params.stream,
    params.subjectId,
    params.subjectName,
    params.chapterId,
    params.chapterTitle,
  ]);

  return (
    <TutorScreen
      initialContext={initialContext}
      initialMode={params.mode as AiTutorMode | undefined}
      onOpenSearch={() => router.push('/search')}
    />
  );
}
