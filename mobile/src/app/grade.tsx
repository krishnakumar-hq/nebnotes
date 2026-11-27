import { useLocalSearchParams, useRouter } from 'expo-router';
import { GradeScreen } from '../screens/GradeScreen';

export default function GradeRoute() {
  const router = useRouter();
  const { gradeId, streamId } = useLocalSearchParams<{
    gradeId?: string;
    streamId?: string;
  }>();

  return (
    <GradeScreen
      gradeId={gradeId || '12'}
      initialStreamId={streamId}
      onBack={() => (router.canGoBack() ? router.back() : router.replace('/explore'))}
      onOpenSubject={(subjectId) =>
        router.push({ pathname: '/subject', params: { subjectId } })
      }
    />
  );
}
