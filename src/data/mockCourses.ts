export interface Lesson {
  id: string;
  title: string;
  status: 'not-started' | 'in-progress' | 'completed';
  duration: string;
  videoUrl?: string;
  description: string;
  resources: Resource[];
}

export interface Resource {
  id: string;
  title: string;
  type: 'pdf' | 'doc' | 'link';
  url: string;
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  status: 'enrolled' | 'completed';
  progress: number;
  totalLessons: number;
  completedLessons: number;
  instructor: {
    name: string;
    avatar: string;
    title: string;
  };
  modules: Module[];
  lastAccessed: string;
}

export const mockCourses: Course[] = [
  {
    id: '1',
    title: 'Code for Educators - Python',
    description: 'Learn Python programming fundamentals and how to teach coding concepts to students effectively.',
    thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&h=450&fit=crop&auto=format',
    status: 'enrolled',
    progress: 25,
    totalLessons: 24,
    completedLessons: 6,
    instructor: {
      name: 'Dr. Sarah Mitchell',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&auto=format',
      title: 'Computer Science Professor'
    },
    lastAccessed: '2026-06-02',
    modules: [
      {
        id: 'm1',
        title: 'Introduction to Python',
        lessons: [
          {
            id: 'l1',
            title: 'Welcome to Python Programming',
            status: 'completed',
            duration: '12 min',
            description: 'An introduction to Python and its applications in education.',
            resources: [
              { id: 'r1', title: 'Python Basics Cheat Sheet', type: 'pdf', url: '#' },
              { id: 'r2', title: 'Installation Guide', type: 'doc', url: '#' }
            ]
          },
          {
            id: 'l2',
            title: 'Setting Up Your Environment',
            status: 'completed',
            duration: '18 min',
            description: 'Learn how to install and configure Python on your computer.',
            resources: [
              { id: 'r3', title: 'IDE Setup Tutorial', type: 'link', url: '#' }
            ]
          },
          {
            id: 'l3',
            title: 'Variables and Data Types',
            status: 'completed',
            duration: '25 min',
            description: 'Understanding Python variables, strings, numbers, and basic data types.',
            resources: []
          }
        ]
      },
      {
        id: 'm2',
        title: 'Python Fundamentals',
        lessons: [
          {
            id: 'l4',
            title: 'Control Flow and Conditionals',
            status: 'completed',
            duration: '30 min',
            description: 'Master if statements, loops, and logical operators.',
            resources: [
              { id: 'r4', title: 'Control Flow Examples', type: 'pdf', url: '#' }
            ]
          },
          {
            id: 'l5',
            title: 'Functions and Modules',
            status: 'completed',
            duration: '28 min',
            description: 'Create reusable code with functions and organize projects with modules.',
            resources: []
          },
          {
            id: 'l6',
            title: 'Lists and Dictionaries',
            status: 'completed',
            duration: '35 min',
            description: 'Work with Python data structures for storing and organizing information.',
            resources: [
              { id: 'r5', title: 'Data Structures Guide', type: 'pdf', url: '#' }
            ]
          }
        ]
      },
      {
        id: 'm3',
        title: 'Practical Applications',
        lessons: [
          {
            id: 'l7',
            title: 'Building Simple Games',
            status: 'in-progress',
            duration: '45 min',
            description: 'Create interactive games to engage students in programming.',
            resources: []
          },
          {
            id: 'l8',
            title: 'Data Analysis Basics',
            status: 'not-started',
            duration: '40 min',
            description: 'Introduction to analyzing data with Python libraries.',
            resources: []
          }
        ]
      }
    ]
  },
  {
    id: '2',
    title: 'Code for Educators - Scratch',
    description: 'Master visual programming with Scratch and learn effective teaching strategies for young learners.',
    thumbnail: 'https://images.unsplash.com/photo-1515378960530-7c0da6231fb1?w=800&h=450&fit=crop&auto=format',
    status: 'enrolled',
    progress: 60,
    totalLessons: 18,
    completedLessons: 11,
    instructor: {
      name: 'Prof. James Chen',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&auto=format',
      title: 'Education Technology Specialist'
    },
    lastAccessed: '2026-06-03',
    modules: [
      {
        id: 'm1',
        title: 'Getting Started with Scratch',
        lessons: [
          {
            id: 'l1',
            title: 'Introduction to Block-Based Coding',
            status: 'completed',
            duration: '15 min',
            description: 'Discover the power of visual programming for education.',
            resources: []
          },
          {
            id: 'l2',
            title: 'Navigating the Scratch Interface',
            status: 'completed',
            duration: '20 min',
            description: 'Explore the Scratch editor and learn to create your first project.',
            resources: [
              { id: 'r1', title: 'Scratch Interface Guide', type: 'pdf', url: '#' }
            ]
          },
          {
            id: 'l3',
            title: 'Sprites and Backdrops',
            status: 'completed',
            duration: '18 min',
            description: 'Learn to work with characters and backgrounds in your projects.',
            resources: []
          }
        ]
      },
      {
        id: 'm2',
        title: 'Interactive Projects',
        lessons: [
          {
            id: 'l4',
            title: 'Animation Basics',
            status: 'completed',
            duration: '25 min',
            description: 'Create engaging animations using motion and looks blocks.',
            resources: []
          },
          {
            id: 'l5',
            title: 'Interactive Stories',
            status: 'in-progress',
            duration: '30 min',
            description: 'Build narratives with user interaction and branching paths.',
            resources: []
          },
          {
            id: 'l6',
            title: 'Game Development',
            status: 'not-started',
            duration: '35 min',
            description: 'Design and build simple games with scoring and levels.',
            resources: []
          }
        ]
      }
    ]
  },
  {
    id: '3',
    title: 'UX/UI Design - TOT',
    description: 'Training of Trainers program for teaching user experience and interface design principles.',
    thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=450&fit=crop&auto=format',
    status: 'completed',
    progress: 100,
    totalLessons: 20,
    completedLessons: 20,
    instructor: {
      name: 'Maria Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&auto=format',
      title: 'Senior UX Designer'
    },
    lastAccessed: '2026-05-28',
    modules: [
      {
        id: 'm1',
        title: 'UX Fundamentals',
        lessons: [
          {
            id: 'l1',
            title: 'Introduction to User Experience',
            status: 'completed',
            duration: '22 min',
            description: 'Understanding the principles of user-centered design.',
            resources: [
              { id: 'r1', title: 'UX Design Principles', type: 'pdf', url: '#' }
            ]
          },
          {
            id: 'l2',
            title: 'User Research Methods',
            status: 'completed',
            duration: '28 min',
            description: 'Learn qualitative and quantitative research techniques.',
            resources: []
          },
          {
            id: 'l3',
            title: 'Creating User Personas',
            status: 'completed',
            duration: '25 min',
            description: 'Develop accurate representations of your target users.',
            resources: []
          }
        ]
      },
      {
        id: 'm2',
        title: 'UI Design Principles',
        lessons: [
          {
            id: 'l4',
            title: 'Visual Hierarchy and Layout',
            status: 'completed',
            duration: '30 min',
            description: 'Master composition and information architecture.',
            resources: []
          },
          {
            id: 'l5',
            title: 'Color Theory for Interfaces',
            status: 'completed',
            duration: '26 min',
            description: 'Apply color psychology and accessibility standards.',
            resources: [
              { id: 'r2', title: 'Color Palette Guide', type: 'pdf', url: '#' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: '4',
    title: 'Code for Educators - Robotics',
    description: 'Hands-on robotics education covering hardware, programming, and classroom integration strategies.',
    thumbnail: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&h=450&fit=crop&auto=format',
    status: 'enrolled',
    progress: 85,
    totalLessons: 16,
    completedLessons: 14,
    instructor: {
      name: 'Dr. Kevin Park',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&auto=format',
      title: 'Robotics Engineer & Educator'
    },
    lastAccessed: '2026-06-04',
    modules: [
      {
        id: 'm1',
        title: 'Robotics Foundations',
        lessons: [
          {
            id: 'l1',
            title: 'Introduction to Educational Robotics',
            status: 'completed',
            duration: '18 min',
            description: 'Overview of robotics platforms and their educational applications.',
            resources: []
          },
          {
            id: 'l2',
            title: 'Robot Components and Sensors',
            status: 'completed',
            duration: '32 min',
            description: 'Understanding motors, sensors, and microcontrollers.',
            resources: [
              { id: 'r1', title: 'Components Reference', type: 'pdf', url: '#' }
            ]
          },
          {
            id: 'l3',
            title: 'Programming Basics',
            status: 'completed',
            duration: '28 min',
            description: 'Write your first robot control program.',
            resources: []
          }
        ]
      },
      {
        id: 'm2',
        title: 'Advanced Projects',
        lessons: [
          {
            id: 'l4',
            title: 'Line Following Robots',
            status: 'completed',
            duration: '35 min',
            description: 'Build and program autonomous navigation systems.',
            resources: []
          },
          {
            id: 'l5',
            title: 'Final Project',
            status: 'in-progress',
            duration: '60 min',
            description: 'Design and present your own robotics teaching module.',
            resources: []
          }
        ]
      }
    ]
  }
];
