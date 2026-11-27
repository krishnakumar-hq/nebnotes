import { useRouter } from 'expo-router';
import { HomeScreen } from '../screens/HomeScreen';

export default function HomeRoute() {
  const router = useRouter();

  return (
    <HomeScreen
      onOpenSearch={() => router.push('/search')}
      onOpenExplore={(gradeId, streamId) =>
        router.push({
          pathname: '/explore',
          params: {
            ...(gradeId ? { gradeId } : {}),
            ...(streamId ? { streamId } : {}),
          },
        })
      }
      onOpenGrade={(gradeId, streamId) =>
        router.push({
          pathname: '/grade',
          params: {
            gradeId,
            ...(streamId ? { streamId } : {}),
          },
        })
      }
      onOpenSubject={(subjectId) =>
        router.push({ pathname: '/subject', params: { subjectId } })
      }
      onOpenChapter={(subjectId, chapterId) =>
        router.push({ pathname: '/chapter', params: { subjectId, chapterId } })
      }
      onOpenTutor={(preset) =>
        router.push({
          pathname: '/tutor',
          params: preset?.mode ? { mode: preset.mode } : {},
        })
      }
    />
  );
}
