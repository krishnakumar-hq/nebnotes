import { useLocalSearchParams, useRouter } from 'expo-router';
import { ChapterReaderScreen } from '../screens/ChapterReaderScreen';

export default function ChapterRoute() {
  const router = useRouter();
  const { subjectId, chapterId } = useLocalSearchParams<{
    subjectId?: string;
    chapterId?: string;
  }>();

  const resolvedSubject = subjectId || 'g12-sci-physics';
  const resolvedChapter = chapterId || 'g12-phy-c01';

  return (
    <ChapterReaderScreen
      subjectId={resolvedSubject}
      chapterId={resolvedChapter}
      onBack={() =>
        router.canGoBack()
          ? router.back()
          : router.replace({ pathname: '/subject', params: { subjectId: resolvedSubject } })
      }
      onNavigateChapter={(subId, chId) =>
        router.replace({ pathname: '/chapter', params: { subjectId: subId, chapterId: chId } })
      }
      onAskAiAboutChapter={(ctx) =>
        router.push({
          pathname: '/tutor',
          params: {
            mode: 'lesson',
            grade: ctx.grade,
            stream: ctx.stream || '',
            subjectId: ctx.subjectId,
            subjectName: ctx.subjectName,
            chapterId: ctx.chapterId,
            chapterTitle: ctx.chapterTitle,
          },
        })
      }
    />
  );
}
