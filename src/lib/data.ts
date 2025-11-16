import type { User, Course, Badge, ProgressData, Lesson } from './types';

export const lessons: Lesson[] = [
  { id: 1, title: 'Introduction to Variables', type: 'video', duration: 10, videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', content: 'In this lesson, we will cover the basics of variables in JavaScript...' },
  { id: 2, title: 'Data Types', type: 'text', duration: 15, content: 'JavaScript has several data types including String, Number, and Boolean...' },
  { id: 3, title: 'Functions and Scope', type: 'video', duration: 18, videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', content: 'Functions are one of the fundamental building blocks in JavaScript...' },
  { id: 4, title: 'What is Python?', type: 'video', duration: 8, videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', content: 'An introduction to the Python programming language and its uses.' },
  { id: 5, title: 'Basic Syntax', type: 'text', duration: 12, content: 'Learn the basic syntax of Python, including indentation and comments.' },
  { id: 6, title: 'Thinking in React', type: 'video', duration: 22, videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', content: 'Learn how to think about your UI in terms of components.' },
  { id: 7, title: 'The UX Design Process', type: 'video', duration: 15, videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', content: 'An overview of the typical UX design process, from research to implementation.' },
  { id: 8, title: 'Introduction to Data Science', type: 'video', duration: 10, videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', content: 'What is data science and why is it important?' },
  { id: 9, title: 'What is AI?', type: 'video', duration: 12, videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', content: 'A high-level overview of Artificial Intelligence.' },
];

export const courses: Course[] = [
  {
    id: 1,
    title: 'JavaScript for Beginners',
    description: 'A comprehensive course for anyone wanting to learn JavaScript from scratch.',
    category: 'Web Development',
    duration: '4 weeks',
    thumbnailUrl: 'course-thumb-js',
    lessons: [lessons[0], lessons[1], lessons[2]],
    rating: 4.8,
    students: 12043,
    author: 'John Doe',
  },
  {
    id: 2,
    title: 'Introduction to Python',
    description: 'Start your journey in programming with Python, one of the most popular languages.',
    category: 'Programming',
    duration: '3 weeks',
    thumbnailUrl: 'course-thumb-python',
    lessons: [lessons[3], lessons[4]],
    rating: 4.9,
    students: 25876,
    author: 'Jane Smith',
  },
  {
    id: 3,
    title: 'Modern Web with React',
    description: 'Build fast, modern, and scalable web applications with React.',
    category: 'Web Development',
    duration: '6 weeks',
    thumbnailUrl: 'course-thumb-react',
    lessons: [lessons[5]],
    rating: 4.7,
    students: 9876,
    author: 'Alex Johnson',
  },
  {
    id: 4,
    title: 'User Experience (UX) Design Fundamentals',
    description: 'Learn the basics of UX design to create user-friendly products.',
    category: 'Design',
    duration: '5 weeks',
    thumbnailUrl: 'course-thumb-ux',
    lessons: [lessons[6]],
    rating: 4.8,
    students: 7543,
    author: 'Emily White',
  },
  {
    id: 5,
    title: 'Data Science Foundations',
    description: 'An introductory course to the world of data science and analytics.',
    category: 'Data Science',
    duration: '8 weeks',
    thumbnailUrl: 'course-thumb-data',
    lessons: [lessons[7]],
    rating: 4.9,
    students: 15234,
    author: 'Michael Brown',
  },
  {
    id: 6,
    title: 'Artificial Intelligence A-Z',
    description: 'Learn the theory and application of AI to build amazing projects.',
    category: 'Artificial Intelligence',
    duration: '10 weeks',
    thumbnailUrl: 'course-thumb-ai',
    lessons: [lessons[8]],
    rating: 4.9,
    students: 11298,
    author: 'Sophia Green',
  },
];

export const user: User = {
  id: 'user-1',
  name: 'Alex Ray',
  email: 'alex.ray@example.com',
  avatarUrl: 'user-avatar-1',
  streak: 12,
  xp: 4500,
  learningGoals: 'Become a full-stack web developer and learn about AI.',
  pastProgress: 'Completed beginner courses on HTML and CSS. Started the JavaScript for Beginners course.',
  completedLessons: [1, 2, 4],
  completedQuizzes: [1],
  savedCourses: [3, 5],
  courses: courses,
};

export const badges: Badge[] = [
  { id: 'badge-1', name: 'First Steps', description: 'Completed your first lesson.', iconUrl: 'badge-first-steps' },
  { id: 'badge-2', name: 'Quick Learner', description: 'Completed a course in under a week.', iconUrl: 'badge-quick-learner' },
  { id: 'badge-3', name: 'Mastery', description: 'Achieved 100% on a quiz.', iconUrl: 'badge-mastery' },
  { id: 'badge-4', name: 'Bookworm', description: 'Read 10 text-based lessons.', iconUrl: 'badge-first-steps' },
  { id: 'badge-5', name: 'Streak Starter', description: 'Maintained a 3-day learning streak.', iconUrl: 'badge-quick-learner' },
  { id: 'badge-6', name: 'Dedicated', description: 'Maintained a 7-day learning streak.', iconUrl: 'badge-mastery' },
];

export const progressData: ProgressData[] = [
  { date: 'Mon', minutesLearned: 30 },
  { date: 'Tue', minutesLearned: 45 },
  { date: 'Wed', minutesLearned: 20 },
  { date: 'Thu', minutesLearned: 60 },
  { date: 'Fri', minutesLearned: 15 },
  { date: 'Sat', minutesLearned: 75 },
  { date: 'Sun', minutesLearned: 0 },
];

export const getCourseById = (id: number) => courses.find(c => c.id === id);
export const getLessonById = (courseId: number, lessonId: number) => {
  const course = getCourseById(courseId);
  return course?.lessons.find(l => l.id === lessonId);
};
