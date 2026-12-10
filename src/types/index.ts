export interface Lesson {
  id: string;
  courseId: string;
  moduleIndex: number;
  moduleTitle: string;
  moduleTitleEn: string;
  title: string;
  titleEn: string;
  duration: string;
  objective: string;
  explanation: string;
  practicalSteps?: string;
  videoSearchQuery?: string;
  starterHtml: string;
  starterCss: string;
  starterJs: string;
  expectedOutputHint: string;
  solutionHtml?: string;
  solutionCss?: string;
  solutionJs?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  questionEn: string;
  options: string[];
  optionsEn: string[];
  correctIndex: number;
  explanation: string;
}

export interface Quiz {
  id: string;
  courseId: string;
  title: string;
  titleEn: string;
  passingScore: number;
  questions: QuizQuestion[];
}

export interface Course {
  id: string;
  title: string;
  titleEn: string;
  shortDescription: string;
  shortDescriptionEn: string;
  level: 'مبتدئ' | 'متوسط' | 'متقدم';
  levelEn: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  totalLessons: number;
  category: string;
  iconName: string;
  color: string;
  imageUrl?: string;
  overview: string;
  learningObjectives: string[];
  modules: {
    title: string;
    titleEn: string;
    lessons: Lesson[];
  }[];
  quiz: Quiz;
  track?: 'frontend' | 'backend' | 'fullstack';
  levelNumber?: number;
  practicalProject?: {
    title: string;
    titleEn: string;
    description: string;
    descriptionEn: string;
  };
}

export interface Badge {
  id: string;
  title: string;
  titleEn: string;
  description: string;
  icon: string;
  unlockedAt?: string;
  color: string;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: 'student' | 'admin';
  avatarUrl?: string;
  enrolledCourseIds: string[];
  completedLessonIds: string[];
  completedExerciseIds?: string[];
  quizScores: Record<string, number>;
  points: number;
  badges: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface UserProject {
  id: string;
  ownerId: string;
  name: string;
  description?: string;
  html: string;
  css: string;
  js: string;
  createdAt: string;
  updatedAt: string;
}

export interface LessonCodeState {
  lessonId: string;
  courseId: string;
  ownerId: string;
  html: string;
  css: string;
  js: string;
  updatedAt: string;
}

export interface ExerciseResult {
  lessonId: string;
  courseId: string;
  ownerId: string;
  status: 'completed';
  html: string;
  css: string;
  js: string;
  completedAt: string;
}

