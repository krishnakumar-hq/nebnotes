import { useLocalSearchParams, useRouter } from 'expo-router';
import { ExploreScreen } from '../screens/ExploreScreen';

export default function ExploreRoute() {
  const router = useRouter();
  const { gradeId, streamId } = useLocalSearchParams<{
    gradeId?: string;
    streamId?: string;
  }>();

  return (
    <ExploreScreen
      initialGradeId={gradeId}
      initialStreamId={streamId}
      onOpenSearch={() => router.push('/search')}
      onOpenSubject={(subjectId) =>
        router.push({ pathname: '/subject', params: { subjectId } })
      }
      onOpenFlashcards={() => router.push('/quiz')}
    />
  );
}
