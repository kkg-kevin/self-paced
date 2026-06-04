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
      },
      {
        id: 'm4',
        title: 'Advanced Python and AI Sessions',
        lessons: [
          {
            id: 'l9',
            title: 'Introduction to GPT',
            status: 'not-started',
            duration: '35 min',
            description: 'Explore how generative AI tools can support classroom coding and content creation.',
            resources: []
          },
          {
            id: 'l10',
            title: 'AI-Powered Human Detection',
            status: 'not-started',
            duration: '40 min',
            description: 'Understand how AI systems detect humans in images and video workflows.',
            resources: [
              { id: 'r6', title: 'Human Detection Workflow Guide', type: 'pdf', url: '#' }
            ]
          },
          {
            id: 'l11',
            title: 'Natural Language Processing',
            status: 'not-started',
            duration: '38 min',
            description: 'Learn how computers process, classify, and respond to human language.',
            resources: []
          },
          {
            id: 'l12',
            title: 'Mastering Object Detection',
            status: 'not-started',
            duration: '42 min',
            description: 'Build a foundation in detecting and labeling objects in visual data.',
            resources: []
          },
          {
            id: 'l13',
            title: 'Hand Pose Classification',
            status: 'not-started',
            duration: '36 min',
            description: 'Classify hand gestures and understand pose-based interaction systems.',
            resources: []
          },
          {
            id: 'l14',
            title: 'Introduction Machine Learning',
            status: 'not-started',
            duration: '45 min',
            description: 'Learn the basic workflow of training, testing, and applying machine learning models.',
            resources: []
          },
          {
            id: 'l15',
            title: 'Introduction to Robotics with Python',
            status: 'not-started',
            duration: '48 min',
            description: 'Connect Python programming concepts to robotics control and automation.',
            resources: []
          },
          {
            id: 'l16',
            title: 'Capstone Project',
            status: 'not-started',
            duration: '60 min',
            description: 'Plan and build a project that combines Python, AI, and classroom learning outcomes.',
            resources: []
          },
          {
            id: 'l17',
            title: 'Closing Ceremony',
            status: 'not-started',
            duration: '20 min',
            description: 'Review learning milestones and prepare for final reflection and next steps.',
            resources: []
          },
          {
            id: 'l18',
            title: 'PictoBlox Power Quiz: Demonstrating Python Mastery',
            status: 'not-started',
            duration: '25 min',
            description: 'Complete a quiz that checks your understanding of Python and applied coding concepts.',
            resources: []
          },
          {
            id: 'l19',
            title: 'Functions and Modular Code',
            status: 'not-started',
            duration: '32 min',
            description: 'Organize programs into reusable functions and smaller logical modules.',
            resources: []
          },
          {
            id: 'l20',
            title: 'Working with Files',
            status: 'not-started',
            duration: '34 min',
            description: 'Read, write, and manage files in Python for practical classroom projects.',
            resources: []
          },
          {
            id: 'l21',
            title: 'Computer Vision Basics',
            status: 'not-started',
            duration: '44 min',
            description: 'Understand the core ideas behind image processing and computer vision systems.',
            resources: []
          },
          {
            id: 'l22',
            title: 'Classroom Coding Activities',
            status: 'not-started',
            duration: '30 min',
            description: 'Design short classroom activities that help learners practice Python concepts.',
            resources: []
          },
          {
            id: 'l23',
            title: 'Portfolio Review',
            status: 'not-started',
            duration: '30 min',
            description: 'Review completed work and prepare a portfolio of learning evidence.',
            resources: []
          },
          {
            id: 'l24',
            title: 'Final Project',
            status: 'not-started',
            duration: '60 min',
            description: 'Complete and present a final project that demonstrates course mastery.',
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
