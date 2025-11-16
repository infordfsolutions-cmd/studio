export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  streak: number;
  xp: number;
  learningGoals: string;
  pastProgress: string;
  completedLessons: number[];
  completedQuizzes: number[];
  savedCourses: number[];
  courses: Course[];
};

export type Course = {
  id: number;
  title: string;
  description: string;
  category: string;
  duration: string;
  thumbnailUrl: string;
  lessons: Lesson[];
  quizzes?: Quiz[];
  rating: number;
  students: number;
  author: string;
};

export type Lesson = {
  id: number;
  title: string;
  type: 'video' | 'text';
  content: string;
  duration: number; // in minutes
  videoUrl?: string;
};

export type Quiz = {
  id: number;
  title: string;
  questions: Question[];
  timeLimit: number; // in minutes
};

export type Question = {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number; // index of the correct option
};

export type Badge = {
  id: string;
  name: string;
  description: string;
  iconUrl: string;
};

export type ProgressData = {
  date: string;
  minutesLearned: number;
};
