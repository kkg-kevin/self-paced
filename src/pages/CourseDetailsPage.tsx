import { useParams, Link, useNavigate } from 'react-router';
import { ArrowLeft, PlayCircle, CheckCircle2, Circle, User, BookOpen } from 'lucide-react';
import * as Accordion from '@radix-ui/react-accordion';
import { mockCourses } from '../data/mockCourses';
import type { Lesson } from '../data/mockCourses';

export default function CourseDetailsPage() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const course = mockCourses.find(c => c.id === courseId);

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-2xl font-semibold text-foreground mb-4">Course not found</h1>
          <Link to="/" className="text-primary hover:underline">
            Back to Courses
          </Link>
        </div>
      </div>
    );
  }

  const status = course.progress === 100 ? 'completed' : course.status;
  const statusConfig = {
    enrolled: { label: 'ENROLLED', className: 'bg-[#38AAE1] text-white' },
    completed: { label: 'COMPLETED', className: 'bg-[#10b981] text-white' }
  };

  const getLessonIcon = (lesson: Lesson) => {
    if (lesson.status === 'completed') {
      return <CheckCircle2 className="w-5 h-5 text-[#10b981]" />;
    } else if (lesson.status === 'in-progress') {
      return <PlayCircle className="w-5 h-5 text-[#38AAE1]" />;
    }
    return <Circle className="w-5 h-5 text-muted-foreground" />;
  };

  const getNextLesson = () => {
    for (const module of course.modules) {
      for (const lesson of module.lessons) {
        if (lesson.status !== 'completed') {
          return lesson;
        }
      }
    }
    return null;
  };

  const nextLesson = getNextLesson();

  return (
    <div className="min-h-screen bg-background">
      <div className="relative h-64 md:h-80 bg-muted overflow-hidden">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/20" />
        <button
          onClick={() => navigate('/')}
          className="absolute top-6 left-6 flex items-center gap-2 px-4 py-2 bg-black/50 text-white rounded-lg hover:bg-black/70 transition-colors backdrop-blur-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Courses</span>
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-10 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-card rounded-lg border border-border p-6 md:p-8 mb-6">
              <div className="mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusConfig[status].className}`}>
                  {statusConfig[status].label}
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-semibold text-card-foreground mb-4">
                {course.title}
              </h1>
              <p className="text-muted-foreground mb-6">
                {course.description}
              </p>

              <div className="flex items-center gap-4 pb-6 border-b border-border">
                <img
                  src={course.instructor.avatar}
                  alt={course.instructor.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-medium text-card-foreground">
                    {course.instructor.name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {course.instructor.title}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-lg border border-border p-6 md:p-8">
              <h2 className="text-2xl font-semibold text-card-foreground mb-6">
                Course Content
              </h2>

              <Accordion.Root type="multiple" className="space-y-3">
                {course.modules.map((module, moduleIndex) => (
                  <Accordion.Item
                    key={module.id}
                    value={module.id}
                    className="border border-border rounded-lg overflow-hidden"
                  >
                    <Accordion.Header>
                      <Accordion.Trigger className="w-full flex items-center justify-between p-4 bg-muted/30 hover:bg-muted/50 transition-colors text-left group">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-medium">
                            {moduleIndex + 1}
                          </div>
                          <div>
                            <div className="font-medium text-card-foreground">
                              {module.title}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {module.lessons.length} lessons
                            </div>
                          </div>
                        </div>
                        <svg
                          className="w-5 h-5 text-muted-foreground transition-transform group-data-[state=open]:rotate-180"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </Accordion.Trigger>
                    </Accordion.Header>
                    <Accordion.Content className="overflow-hidden data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up">
                      <div className="bg-card">
                        {module.lessons.map((lesson, lessonIndex) => (
                          <Link
                            key={lesson.id}
                            to={`/course/${courseId}/lesson/${lesson.id}`}
                            className="flex items-center gap-4 p-4 hover:bg-muted/20 transition-colors border-t border-border/50 group/lesson"
                          >
                            {getLessonIcon(lesson)}
                            <div className="flex-1">
                              <div className="font-medium text-card-foreground group-hover/lesson:text-primary transition-colors">
                                Lesson {moduleIndex + 1}.{lessonIndex + 1}: {lesson.title}
                              </div>
                              <div className="text-sm text-muted-foreground">
                                {lesson.duration}
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </Accordion.Content>
                  </Accordion.Item>
                ))}
              </Accordion.Root>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-card rounded-lg border border-border p-6 sticky top-6">
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-muted-foreground">Overall Progress</span>
                  <span className="text-2xl font-semibold text-card-foreground">
                    {course.progress}%
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-[#38AAE1] h-full rounded-full transition-all duration-500"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-border">
                <div>
                  <div className="text-2xl font-semibold text-card-foreground">
                    {course.completedLessons}
                  </div>
                  <div className="text-sm text-muted-foreground">Completed</div>
                </div>
                <div>
                  <div className="text-2xl font-semibold text-card-foreground">
                    {course.totalLessons - course.completedLessons}
                  </div>
                  <div className="text-sm text-muted-foreground">Remaining</div>
                </div>
              </div>

              {nextLesson && course.progress < 100 && (
                <Link
                  to={`/course/${courseId}/lesson/${nextLesson.id}`}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity mb-3"
                >
                  <PlayCircle className="w-5 h-5" />
                  <span>Continue Learning</span>
                </Link>
              )}

              {course.progress === 100 && (
                <button className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-[#10b981] text-white rounded-lg font-medium hover:opacity-90 transition-opacity">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Course Completed</span>
                </button>
              )}

              <div className="mt-6 pt-6 border-t border-border space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <BookOpen className="w-5 h-5 text-muted-foreground" />
                  <span className="text-card-foreground">
                    {course.totalLessons} Total Lessons
                  </span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <User className="w-5 h-5 text-muted-foreground" />
                  <span className="text-card-foreground">
                    Instructor: {course.instructor.name}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
