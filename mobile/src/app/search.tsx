import { useRouter } from 'expo-router';
import { SearchScreen } from '../screens/SearchScreen';

export default function SearchRoute() {
  const router = useRouter();

  return (
    <SearchScreen
      onBack={() => (router.canGoBack() ? router.back() : router.replace('/home'))}
      onSelectHit={(hit) => {
        if (hit.kind === 'grade' && hit.grade) {
          router.push({ pathname: '/grade', params: { gradeId: hit.grade } });
        } else if (hit.kind === 'subject' && hit.subjectId) {
          router.push({ pathname: '/subject', params: { subjectId: hit.subjectId } });
        } else if (hit.chapterId && hit.subjectId) {
          router.push({
            pathname: '/chapter',
            params: { subjectId: hit.subjectId, chapterId: hit.chapterId },
          });
        } else if (hit.subjectId) {
          router.push({ pathname: '/subject', params: { subjectId: hit.subjectId } });
        }
      }}
    />
  );
}
