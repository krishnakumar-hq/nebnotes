import { useRouter } from 'expo-router';
import { SavedScreen } from '../screens/SavedScreen';

export default function SavedRoute() {
  const router = useRouter();

  return (
    <SavedScreen
      onOpenSearch={() => router.push('/search')}
      onOpenChapter={(subjectId, chapterId) =>
        router.push({ pathname: '/chapter', params: { subjectId, chapterId } })
      }
      onOpenExplore={() => router.push('/explore')}
    />
  );
}
