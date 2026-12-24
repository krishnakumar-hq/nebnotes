export type EducationLevel = 'school' | 'bachelors' | 'platform';
export type ActorType = 'student' | 'anonymous';
export type PlatformType = 'web' | 'mobile';

export type LearningEventType =
  | 'page_view'
  | 'website_visit'
  | 'login'
  | 'logout'
  | 'dashboard_opened'
  | 'grade_visited'
  | 'semester_visited'
  | 'subject_opened'
  | 'lesson_opened'
  | 'notes_opened'
  | 'lesson_milestone'
  | 'lesson_completed'
  | 'lesson_uncompleted'
  | 'lesson_bookmarked'
  | 'lesson_unbookmarked'
  | 'exercise_opened'
  | 'question_viewed'
  | 'solution_viewed'
  | 'quiz_started'
  | 'quiz_submitted'
  | 'pdf_opened'
  | 'pdf_downloaded'
  | 'video_started'
  | 'video_paused'
  | 'video_resumed'
  | 'video_progress'
  | 'video_completed'
  | 'search_used'
  | 'resource_accessed'
  | 'study_time_ping';

export interface CurriculumContext {
  educationLevel: EducationLevel;
  gradeOrProgramme: string; // '6'..'12' | 'csit' | 'general'
  semester?: number | null; // 1..8 for bachelors
  subjectId?: string | null;
  unitId?: string | null;
  lessonId?: string | null;
  topicId?: string | null;
  resourceId?: string | null;
}

export interface IncomingLearningEvent {
  eventId: string;
  sessionId: string;
  platform?: PlatformType;
  eventType: LearningEventType;
  context: CurriculumContext;
  durationSeconds?: number;
  progressPercent?: number;
  timestamp?: string;
  isReturning?: boolean;
  entryPath?: string;
}

export interface IncomingMcqAttempt {
  attemptId: string;
  sessionId: string;
  platform?: PlatformType;
  context: CurriculumContext;
  questionId: string;
  selectedOption: string;
  timeTakenMs: number;
  attemptNumber?: number;
  quizSessionId?: string;
  timestamp?: string;
  // Client may pass isCorrect for UI display, but server ALWAYS ignores it and validates against trusted registry
  isCorrect?: boolean;
}

export interface IncomingQuizAttempt {
  quizAttemptId: string;
  sessionId: string;
  platform?: PlatformType;
  context: CurriculumContext;
  assessmentId?: string;
  quizTitle?: string;
  quizSessionId?: string;
  totalQuestions: number;
  attemptedQuestions: number;
  skippedQuestions: number;
  correctAnswers: number;
  incorrectAnswers: number;
  durationSeconds: number;
  status: 'started' | 'completed' | 'abandoned';
  timestamp?: string;
}

export interface AnalyticsBatchPayload {
  sessionId: string;
  platform?: PlatformType;
  isReturning?: boolean;
  entryPath?: string;
  events?: IncomingLearningEvent[];
  mcqAttempts?: IncomingMcqAttempt[];
  quizAttempts?: IncomingQuizAttempt[];
  linkSessionToAccount?: boolean;
}

export interface D1PreparedStatementLike {
  bind(...values: unknown[]): D1PreparedStatementLike;
  first<T = Record<string, unknown>>(colName?: string): Promise<T | null>;
  run<T = Record<string, unknown>>(): Promise<{ success: boolean; meta?: Record<string, unknown>; results?: T[] }>;
  all<T = Record<string, unknown>>(): Promise<{ success: boolean; results: T[]; meta?: Record<string, unknown> }>;
}

export interface D1DatabaseLike {
  prepare(query: string): D1PreparedStatementLike;
  batch<T = unknown>(statements: D1PreparedStatementLike[]): Promise<Array<{ success: boolean; results?: T[]; meta?: Record<string, unknown> }>>;
}

export interface StreakBadge {
  id: string;
  title: string;
  description: string;
  requiredDays: number;
  earned: boolean;
}

export interface StudentDashboardData {
  studentKey?: string;
  configured: boolean;
  degradedMode: boolean;
  overview: {
    todayStudySeconds: number;
    weeklyStudySeconds: number;
    monthlyStudySeconds: number;
    totalStudySeconds: number;
    avgSessionSeconds: number;
    totalMcqAttempted: number;
    totalMcqCorrect: number;
    totalMcqIncorrect: number;
    unverifiedMcqAttempted?: number;
    overallAccuracy: number;
    totalQuizAttempts?: number;
    verifiedQuizAttempts?: number;
    averageQuizPercentage?: number | null;
    lessonsCompleted: number;
    lessonsInProgress?: number;
    subjectsStudied: number;
    currentStreak: number;
    longestStreak: number;
    totalActiveDays: number;
    weeklyGoalMinutes: number;
    monthlyGoalMinutes: number;
    consentAcceptedAt: string | null;
    analyticsOptOut?: boolean;
    leaderboardOptIn: boolean;
  };
  dailyActivity: Array<{
    nepalDate: string;
    activeSeconds: number;
    mcqAttempted: number;
    mcqCorrect: number;
    lessonsCompleted: number;
    quizzesCompleted: number;
    meaningfulDay: boolean;
  }>;
  badges: StreakBadge[];
  subjectPerformance: Array<{
    subjectId: string;
    educationLevel: string;
    gradeOrProgramme: string;
    semester: number | null;
    mcqAttempted: number;
    mcqCorrect: number;
    mcqIncorrect: number;
    unverifiedMcqAttempted?: number;
    accuracy: number;
    quizzesCompleted?: number;
    avgQuizPercent?: number | null;
    activeSeconds: number;
    lessonsStarted: number;
    lessonsCompleted: number;
    completionPercent: number;
    lastStudiedAt?: string | null;
  }>;
  unitPerformance?: Array<{
    subjectId: string;
    unitId: string;
    educationLevel: string;
    gradeOrProgramme: string;
    semester: number | null;
    mcqAttempted: number;
    mcqCorrect: number;
    mcqIncorrect: number;
    unverifiedMcqAttempted: number;
    accuracy: number;
    activeSeconds: number;
    lessonsStarted: number;
    lessonsCompleted: number;
    completionPercent: number;
    lastAccessedAt: string | null;
  }>;
  quizResults?: Array<{
    quizAttemptId: string;
    assessmentId?: string | null;
    quizTitle: string;
    quizSessionId: string | null;
    educationLevel: string;
    gradeOrProgramme: string;
    semester: number | null;
    subjectId: string;
    unitId: string | null;
    totalQuestions: number;
    attemptedQuestions: number;
    skippedQuestions: number;
    correctAnswers: number;
    incorrectAnswers: number;
    verifiedQuestions: number;
    unverifiedQuestions: number;
    marksObtained: number;
    maxMarks: number;
    accuracyPercent: number;
    assessmentPercentage?: number | null;
    verifiedAnswerAccuracy?: number | null;
    verificationStatus: 'server_verified' | 'partial_verified' | 'unverified_self_reported' | string;
    durationSeconds: number;
    createdAt: string;
    questions: Array<{
      attemptId: string;
      questionId: string;
      selectedOption: string;
      correctOption: string | null;
      isCorrect: boolean;
      verificationSource: string;
      timeTakenMs: number;
    }>;
  }>;
  mistakeHistory?: Array<{
    attemptId: string;
    questionId: string;
    educationLevel: string;
    gradeOrProgramme: string;
    semester: number | null;
    subjectId: string;
    unitId: string | null;
    topicId: string | null;
    selectedOption: string;
    correctOption: string | null;
    timeTakenMs: number;
    attemptNumber: number;
    createdAt: string;
  }>;
  topicPerformance: {
    strongTopics: Array<{ topicId: string; subjectId: string; attempted: number; accuracy: number }>;
    weakTopics: Array<{ topicId: string; subjectId: string; attempted: number; accuracy: number }>;
  };
  recentLessons: Array<{
    lessonId: string;
    subjectId: string;
    unitId: string | null;
    gradeOrProgramme: string;
    semester: number | null;
    maxMilestone: number;
    completed: boolean;
    activeSeconds: number;
    lastAccessedAt: string;
  }>;
  lessonProgress?: Array<{
    lessonId: string;
    subjectId: string;
    unitId: string | null;
    educationLevel: string;
    gradeOrProgramme: string;
    semester: number | null;
    maxMilestone: number;
    completed: boolean;
    activeSeconds: number;
    lastAccessedAt: string;
  }>;
  recentMcqAttempts: Array<{
    attemptId: string;
    questionId: string;
    subjectId: string;
    topicId: string | null;
    selectedOption: string;
    correctOption: string | null;
    isCorrect: boolean;
    verificationSource?: 'server_registry' | 'unverified_client' | string;
    timeTakenMs: number;
    attemptNumber: number;
    createdAt: string;
  }>;
  recommendations: Array<{
    id: string;
    type: 'strength' | 'revise' | 'continue' | 'retry';
    title: string;
    description: string;
    href?: string;
  }>;
}
