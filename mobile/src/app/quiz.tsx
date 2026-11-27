import { useRouter } from 'expo-router';
import { QuizScreen } from '../screens/QuizScreen';

export default function QuizRoute() {
  const router = useRouter();
  return (
    <QuizScreen
      onBack={() => (router.canGoBack() ? router.back() : router.replace('/explore'))}
    />
  );
}
