import { useState, useMemo } from 'react';
import { Search, Filter, ArrowUpDown } from 'lucide-react';
import CourseCard from '../components/CourseCard';
import { mockCourses } from '../data/mockCourses';

type FilterType = 'all' | 'in-progress' | 'completed';
type SortType = 'recent' | 'progress' | 'name';

export default function CoursesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');
  const [sort, setSort] = useState<SortType>('recent');

  const filteredAndSortedCourses = useMemo(() => {
    let filtered = mockCourses;

    if (searchQuery) {
      filtered = filtered.filter(course =>
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (filter === 'in-progress') {
      filtered = filtered.filter(course => course.progress > 0 && course.progress < 100);
    } else if (filter === 'completed') {
      filtered = filtered.filter(course => course.progress === 100);
    }

    const sorted = [...filtered];
    if (sort === 'recent') {
      sorted.sort((a, b) => new Date(b.lastAccessed).getTime() - new Date(a.lastAccessed).getTime());
    } else if (sort === 'progress') {
      sorted.sort((a, b) => b.progress - a.progress);
    } else if (sort === 'name') {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    }

    return sorted;
  }, [searchQuery, filter, sort]);

  const showEmptyState = filteredAndSortedCourses.length === 0;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="mb-8 md:mb-12">
          <h1 className="text-3xl md:text-4xl font-semibold text-foreground mb-3">
            My Courses
          </h1>
          <p className="text-base md:text-lg text-muted-foreground">
            Continue learning and track your progress across all enrolled courses.
          </p>
        </div>

        <div className="mb-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative md:col-span-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search courses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-input-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all"
              />
            </div>

            <div className="grid grid-cols-2 gap-4 md:col-span-2">
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value as FilterType)}
                  className="w-full pl-11 pr-10 py-3 bg-input-background border border-border rounded-lg text-foreground appearance-none focus:outline-none focus:ring-2 focus:ring-ring transition-all cursor-pointer"
                >
                  <option value="all">All Courses</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>

              <div className="relative">
                <ArrowUpDown className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortType)}
                  className="w-full pl-11 pr-10 py-3 bg-input-background border border-border rounded-lg text-foreground appearance-none focus:outline-none focus:ring-2 focus:ring-ring transition-all cursor-pointer"
                >
                  <option value="recent">Recently Accessed</option>
                  <option value="progress">Progress</option>
                  <option value="name">Course Name</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {showEmptyState ? (
          <div className="text-center py-16 md:py-24">
            <div className="max-w-md mx-auto">
              <h2 className="text-2xl font-semibold text-foreground mb-3">
                No courses found
              </h2>
              <p className="text-muted-foreground mb-6">
                You are not enrolled in any self-paced courses yet.
              </p>
              <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity">
                Browse Courses
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredAndSortedCourses.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
