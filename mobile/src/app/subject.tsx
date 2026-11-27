import { useLocalSearchParams, useRouter } from 'expo-router';
import { SubjectScreen } from '../screens/SubjectScreen';
import { mobileStore } from '../store';

export default function SubjectRoute() {
  const router = useRouter();
  const { subjectId } = useLocalSearchParams<{ subjectId?: string }>();
  const resolvedId = subjectId || 'g12-sci-physics';
  const subject = mobileStore.getSubjectById(resolvedId);

  return (
    <SubjectScreen
      subjectId={resolvedId}
      onBack={() => (router.canGoBack() ? router.back() : router.replace('/explore'))}
      onOpenChapter={(subId, chapterId) =>
        router.push({ pathname: '/chapter', params: { subjectId: subId, chapterId } })
      }
      onOpenTutorForSubject={(subId) =>
        router.push({
          pathname: '/tutor',
          params: {
            grade: subject?.grade || '12',
            stream: subject?.stream || '',
            subjectId: subId,
            subjectName: subject?.name || '',
          },
        })
      }
    />
  );
}
