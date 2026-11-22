

import { useRouter } from "expo-router";
import { HomeScreen } from "../screens/HomeScreen";

export default function Home() {
  const router = useRouter();

  const handleSelectGrade = (gradeId: string) => {
    router.push({ pathname: "/notes", params: { gradeId } });
  };
  const handleSelectSubject = (subjectId: string) => {
    router.push({ pathname: "/notes", params: { subjectId } });
  };
  const handleNavigateToTab = (tab: string) => {
    router.push(`/${tab}`);
  };

  return (
    <HomeScreen
      onSelectGrade={handleSelectGrade}
      onSelectSubject={handleSelectSubject}
      onNavigateToTab={handleNavigateToTab}
    />
  );
}
