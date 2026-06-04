import { Link } from 'react-router';
import { BookOpen } from 'lucide-react';
import type { Course } from '../data/mockCourses';

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  const statusConfig = {
    enrolled: {
      label: 'ENROLLED',
      className: 'bg-[#38AAE1] text-white'
    },
    completed: {
      label: 'COMPLETED',
      className: 'bg-[#10b981] text-white'
    }
  };

  const status = course.progress === 100 ? 'completed' : course.status;
  const statusInfo = statusConfig[status];

  return (
    <Link
      to={`/course/${course.id}`}
      className="group block bg-card rounded-lg overflow-hidden border border-border hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
    >
      <div className="relative">
        <div className="aspect-[16/9] bg-muted overflow-hidden">
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="absolute top-3 left-3">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusInfo.className}`}>
            {statusInfo.label}
          </span>
        </div>
      </div>

      <div className="p-4 md:p-5">
        <h3 className="text-lg font-semibold text-card-foreground mb-2 group-hover:text-primary transition-colors">
          {course.title}
        </h3>

        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
          <BookOpen className="w-4 h-4" />
          <span>{course.totalLessons} lessons</span>
        </div>

        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {course.description}
        </p>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-medium text-card-foreground">{course.progress}% Complete</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
            <div
              className="bg-[#38AAE1] h-full rounded-full transition-all duration-500"
              style={{ width: `${course.progress}%` }}
            />
          </div>
        </div>
      </div>
    </Link>
  );
}
