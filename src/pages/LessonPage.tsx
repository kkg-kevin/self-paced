import { useParams, useNavigate, Link } from 'react-router';
import { ArrowLeft, ChevronLeft, ChevronRight, Download, FileText, Link as LinkIcon, CheckCircle2 } from 'lucide-react';
import { mockCourses } from '../data/mockCourses';
import type { Lesson, Module } from '../data/mockCourses';

export default function LessonPage() {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();

  const course = mockCourses.find(c => c.id === courseId);

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-2xl font-semibold text-foreground mb-4">Course not found</h1>
          <Link to="/" className="text-primary hover:underline">Back to Courses</Link>
        </div>
      </div>
    );
  }

  let currentLesson: Lesson | null = null;
  let currentModule: Module | null = null;
  let lessonNumber = '';

  for (let moduleIndex = 0; moduleIndex < course.modules.length; moduleIndex++) {
    const module = course.modules[moduleIndex];
    const lessonIndex = module.lessons.findIndex(l => l.id === lessonId);
    if (lessonIndex !== -1) {
      currentLesson = module.lessons[lessonIndex];
      currentModule = module;
      lessonNumber = `${moduleIndex + 1}.${lessonIndex + 1}`;
      break;
    }
  }

  if (!currentLesson || !currentModule) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-2xl font-semibold text-foreground mb-4">Lesson not found</h1>
          <Link to={`/course/${courseId}`} className="text-primary hover:underline">
            Back to Course
          </Link>
        </div>
      </div>
    );
  }

  const getAllLessons = () => {
    const allLessons: { lesson: Lesson; moduleId: string }[] = [];
    course.modules.forEach(module => {
      module.lessons.forEach(lesson => {
        allLessons.push({ lesson, moduleId: module.id });
      });
    });
    return allLessons;
  };

  const allLessons = getAllLessons();
  const currentIndex = allLessons.findIndex(l => l.lesson.id === lessonId);
  const previousLesson = currentIndex > 0 ? allLessons[currentIndex - 1] : null;
  const nextLesson = currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null;

  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'pdf':
        return <FileText className="w-5 h-5 text-destructive" />;
      case 'doc':
        return <FileText className="w-5 h-5 text-[#38AAE1]" />;
      case 'link':
        return <LinkIcon className="w-5 h-5 text-muted-foreground" />;
      default:
        return <Download className="w-5 h-5 text-muted-foreground" />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-card border-b border-border sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate(`/course/${courseId}`)}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="hidden sm:inline">Back to Course</span>
            </button>
            <div className="text-sm text-muted-foreground">
              Lesson {lessonNumber} of {allLessons.length}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-card rounded-lg border border-border overflow-hidden mb-6">
          <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center relative">
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center mb-4 mx-auto">
                <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <p className="text-white/80 text-sm">Video Player Placeholder</p>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-lg border border-border p-6 md:p-8 mb-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="text-sm text-muted-foreground mb-2">
                {currentModule.title}
              </div>
              <h1 className="text-2xl md:text-3xl font-semibold text-card-foreground mb-2">
                Lesson {lessonNumber}: {currentLesson.title}
              </h1>
              <div className="text-sm text-muted-foreground">
                Duration: {currentLesson.duration}
              </div>
            </div>
            {currentLesson.status === 'completed' && (
              <CheckCircle2 className="w-6 h-6 text-[#10b981] flex-shrink-0" />
            )}
          </div>

          <p className="text-muted-foreground leading-relaxed">
            {currentLesson.description}
          </p>
        </div>

        {currentLesson.resources.length > 0 && (
          <div className="bg-card rounded-lg border border-border p-6 md:p-8 mb-6">
            <h2 className="text-xl font-semibold text-card-foreground mb-4">
              Downloadable Resources
            </h2>
            <div className="space-y-3">
              {currentLesson.resources.map(resource => (
                <a
                  key={resource.id}
                  href={resource.url}
                  className="flex items-center gap-3 p-4 rounded-lg border border-border hover:bg-muted/20 transition-colors group"
                >
                  {getResourceIcon(resource.type)}
                  <span className="flex-1 text-card-foreground group-hover:text-primary transition-colors">
                    {resource.title}
                  </span>
                  <Download className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </a>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center justify-between gap-4">
          {previousLesson ? (
            <Link
              to={`/course/${courseId}/lesson/${previousLesson.lesson.id}`}
              className="flex items-center gap-2 px-6 py-3 border border-border rounded-lg hover:bg-muted/20 transition-colors text-card-foreground"
            >
              <ChevronLeft className="w-5 h-5" />
              <span className="hidden sm:inline">Previous Lesson</span>
              <span className="sm:hidden">Previous</span>
            </Link>
          ) : (
            <div />
          )}

          {nextLesson ? (
            <Link
              to={`/course/${courseId}/lesson/${nextLesson.lesson.id}`}
              className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity font-medium ml-auto"
            >
              <span className="hidden sm:inline">Next Lesson</span>
              <span className="sm:hidden">Next</span>
              <ChevronRight className="w-5 h-5" />
            </Link>
          ) : (
            <button
              onClick={() => navigate(`/course/${courseId}`)}
              className="flex items-center gap-2 px-6 py-3 bg-[#10b981] text-white rounded-lg hover:opacity-90 transition-opacity font-medium ml-auto"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>Complete Course</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
