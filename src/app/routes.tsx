import { createBrowserRouter } from 'react-router';
import CoursesPage from '../pages/CoursesPage';
import CourseDetailsPage from '../pages/CourseDetailsPage';
import LessonPage from '../pages/LessonPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <CoursesPage />
  },
  {
    path: '/course/:courseId',
    element: <CourseDetailsPage />
  },
  {
    path: '/course/:courseId/lesson/:lessonId',
    element: <LessonPage />
  },
  {
    path: '*',
    element: (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-4xl font-semibold text-foreground mb-4">404</h1>
          <p className="text-muted-foreground mb-6">Page not found</p>
          <a href="/" className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity">
            Back to Courses
          </a>
        </div>
      </div>
    )
  }
]);
