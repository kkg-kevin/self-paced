# Self-Paced Courses Module - LMS

A modern, professional Learning Management System module for displaying and managing self-paced courses. Built with React, TypeScript, Tailwind CSS, and React Router.

## Features

### Course Listing
- **Responsive Grid Layout**: 4 columns on desktop, 2 on tablet, 1 on mobile
- **Search Functionality**: Filter courses by title or description
- **Advanced Filters**: Filter by status (All, In Progress, Completed)
- **Sorting Options**: Sort by Recently Accessed, Progress, or Course Name
- **Course Cards**: Rich visual cards with:
  - Course thumbnail images
  - Status badges (ENROLLED/COMPLETED)
  - Progress tracking with animated progress bars
  - Lesson counts
  - Hover animations with scale and shadow effects

### Course Details
- **Hero Section**: Large banner with course thumbnail
- **Course Information**:
  - Course title, description, and status
  - Instructor profile with avatar
  - Overall progress tracking
  - Completed vs remaining lessons counter
- **Module Accordion**: Expandable modules showing:
  - Numbered module structure
  - Lesson list with completion status icons
  - Individual lesson durations
- **Interactive Navigation**:
  - Continue Learning button (jumps to next incomplete lesson)
  - Sticky sidebar with progress summary
  - Course completion indicator

### Lesson View
- **Video Player**: Placeholder for video content integration
- **Lesson Information**:
  - Module context breadcrumb
  - Lesson title and duration
  - Completion status indicator
- **Downloadable Resources**:
  - PDF, DOC, and link resources
  - Type-specific icons
  - Download affordances
- **Navigation**:
  - Previous/Next lesson buttons
  - Progress tracking (Lesson X of Y)
  - Return to course details

### Empty State
- Displays when no courses are found
- Call-to-action to browse courses

## Brand Colors

```css
Primary: #25476A   (Deep professional blue)
Secondary: #38AAE1 (Bright blue)
Accent: #FEB139    (Warm orange)
Success: #10b981   (Green)
```

## Technology Stack

- **React 18**: UI framework
- **TypeScript**: Type safety
- **React Router 7**: Client-side routing
- **Tailwind CSS 4**: Utility-first styling
- **Radix UI**: Accessible component primitives (Accordion, Progress)
- **Lucide React**: Icon library
- **Vite**: Build tool and dev server

## Project Structure

```
src/
├── app/
│   ├── App.tsx              # Main app component with RouterProvider
│   └── routes.tsx           # React Router configuration
├── components/
│   └── CourseCard.tsx       # Reusable course card component
├── data/
│   └── mockCourses.ts       # Mock course data and TypeScript interfaces
├── pages/
│   ├── CoursesPage.tsx      # Course listing with search/filter
│   ├── CourseDetailsPage.tsx # Individual course details
│   └── LessonPage.tsx       # Lesson view with resources
└── styles/
    ├── fonts.css            # Google Fonts import (Inter, JetBrains Mono)
    ├── theme.css            # Design tokens and CSS variables
    ├── tailwind.css         # Tailwind configuration
    └── index.css            # Main stylesheet entry
```

## Routes

- `/` - My Courses (course listing)
- `/course/:courseId` - Course details with modules
- `/course/:courseId/lesson/:lessonId` - Individual lesson view

## Data Structure

### Course Interface
```typescript
interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  status: 'enrolled' | 'completed';
  progress: number; // 0-100
  totalLessons: number;
  completedLessons: number;
  instructor: {
    name: string;
    avatar: string;
    title: string;
  };
  modules: Module[];
  lastAccessed: string; // ISO date
}
```

### Module Interface
```typescript
interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}
```

### Lesson Interface
```typescript
interface Lesson {
  id: string;
  title: string;
  status: 'not-started' | 'in-progress' | 'completed';
  duration: string;
  description: string;
  resources: Resource[];
}
```

## Sample Courses

1. **Code for Educators - Python** (25% complete)
   - 24 lessons across 3 modules
   - Introduction, Fundamentals, Practical Applications

2. **Code for Educators - Scratch** (60% complete)
   - 18 lessons across 2 modules
   - Getting Started, Interactive Projects

3. **UX/UI Design - TOT** (100% complete)
   - 20 lessons across 2 modules
   - UX Fundamentals, UI Design Principles

4. **Code for Educators - Robotics** (85% complete)
   - 16 lessons across 2 modules
   - Robotics Foundations, Advanced Projects

## Development

### Install Dependencies
```bash
pnpm install
```

### Run Development Server
```bash
pnpm dev
```

### Build for Production
```bash
pnpm build
```

## Responsive Design

The application is fully responsive with breakpoints at:
- **Mobile**: < 768px (1 column grid)
- **Tablet**: 768px - 1023px (2 column grid)
- **Desktop**: 1024px - 1279px (3 column grid)
- **Wide Desktop**: ≥ 1280px (4 column grid)

## Accessibility

- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus indicators on all interactive elements
- Minimum contrast ratios meet WCAG AA standards
- Alt text on all images

## Future Integration

This module is designed to be integrated with a backend API:

- Replace `mockCourses` in `src/data/mockCourses.ts` with API calls
- Implement state management (Redux, Zustand, or React Query)
- Add authentication and user session management
- Connect video player to actual video hosting service
- Implement resource download functionality
- Add course enrollment and completion tracking
- Enable progress persistence

## Design Guidelines

See `guidelines/Guidelines.md` for complete design system documentation including:
- Typography scale
- Color tokens
- Component patterns
- Interaction states
- Animation principles
- Layout guidelines

## License

This is a demo project for Learning Management System integration.
