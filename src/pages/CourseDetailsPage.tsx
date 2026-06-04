import { useEffect, useMemo, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router';
import {
  ArrowLeft,
  Award,
  Check,
  ChevronLeft,
  ChevronRight,
  Circle,
  FileText,
  HelpCircle,
  ListChecks,
  Menu,
  MessageSquareText,
  Play,
  Star,
  Upload,
} from 'lucide-react';
import * as Accordion from '@radix-ui/react-accordion';
import { mockCourses } from '../data/mockCourses';
import type { Lesson } from '../data/mockCourses';

type SessionStatus = 'completed' | 'in-progress' | 'not-started';
type CourseView = 'overview' | 'reader';

interface Topic {
  id: string;
  title: string;
  status: SessionStatus;
}

interface CourseSession {
  id: string;
  title: string;
  status: SessionStatus;
  topics: Topic[];
  sourceLesson?: Lesson;
}

interface AssignmentSubmission {
  fileName: string;
  submittedAt: string;
}

const sessionTitles = [
  'Introduction to Python in PictoBlox',
  'Game Development in Python',
  'Real-time Face Detection',
  'Introduction to GPT',
  'AI-Powered Human Detection',
  'Natural Language Processing',
  'Mastering Object Detection',
  'Hand Pose Classification',
  'Introduction Machine Learning',
  'Introduction to Robotics with Python',
  'Capstone Project',
  'Closing Ceremony',
  'PictoBlox Power Quiz: Demonstrating Python Mastery',
  'Functions and Modular Code',
  'Lists and Dictionaries',
  'Working with Files',
  'Computer Vision Basics',
  'Machine Learning Models',
  'Object Detection Workflows',
  'Classroom Coding Activities',
  'Teaching Practice Lab',
  'Assessment Design',
  'Portfolio Review',
  'Final Project',
];

const topicTitles = [
  'Learning Outcomes',
  'Introduction',
  'Main Concepts',
  'Activities',
  'Notes',
  'Assignment',
  'Resources',
];

function flattenLessons(course: (typeof mockCourses)[number]) {
  return course.modules.flatMap(module => module.lessons);
}

function getTopicCount(index: number) {
  return topicTitles.length;
}

function getSectionContent(sectionTitle: string, session: CourseSession, courseTitle: string) {
  const content: Record<string, { heading: string; intro: string; points: string[] }> = {
    'Learning Outcomes': {
      heading: `What you will learn in ${session.title}`,
      intro: `By the end of this session, you should be able to connect ${session.title} to practical learning goals in ${courseTitle}.`,
      points: [
        'Understand the session fundamentals',
        'Explain the key ideas in your own words',
        'Apply the concept in a guided learning task',
        'Identify where the concept fits in a classroom or project workflow',
      ],
    },
    Introduction: {
      heading: `Introduction to ${session.title}`,
      intro: session.sourceLesson?.description ?? `This section introduces ${session.title} and prepares you for the concepts, practice work, and assignment that follow.`,
      points: [
        'Review the purpose of the session',
        'Connect the topic to real-world examples',
        'Preview the activities and expected outputs',
      ],
    },
    'Main Concepts': {
      heading: `Core concepts in ${session.title}`,
      intro: `This section breaks down the most important ideas you need before attempting the practical work.`,
      points: [
        'Key vocabulary and definitions',
        'Step-by-step explanation of the concept',
        'Common patterns, examples, and mistakes to avoid',
      ],
    },
    Activities: {
      heading: `Practice activities for ${session.title}`,
      intro: `Use these activities to turn the session concepts into hands-on learning.`,
      points: [
        'Follow a guided practical exercise',
        'Complete a hands-on implementation task',
        'Reflect on how you would teach or reuse the activity',
      ],
    },
    Notes: {
      heading: `Important notes for ${session.title}`,
      intro: `These notes summarize the explanations and reminders that matter most for this session.`,
      points: [
        'Important explanations and key takeaways',
        'Tips for debugging and checking your work',
        'Helpful teaching notes for learners who need support',
      ],
    },
    Assignment: {
      heading: `Assignment: ${session.title}`,
      intro: `Complete a short task that proves you can apply this session independently.`,
      points: [
        `Build or submit a practical task connected to ${session.title}`,
        'Include a short reflection on what you learned',
        'Check your work against the session outcomes before marking it complete',
      ],
    },
    Resources: {
      heading: `Resources for ${session.title}`,
      intro: `Use these materials to review, extend, or download supporting content for this session.`,
      points: session.sourceLesson?.resources.length
        ? session.sourceLesson.resources.map(resource => `${resource.title} (${resource.type.toUpperCase()})`)
        : ['PDFs', 'Videos', 'External links', 'Downloadable materials'],
    },
  };

  return content[sectionTitle] ?? content.Introduction;
}

function buildSessions(course: (typeof mockCourses)[number]): CourseSession[] {
  const lessons = flattenLessons(course);
  const sessionCount = Math.max(course.totalLessons, lessons.length);

  return Array.from({ length: sessionCount }, (_, index) => {
    const lesson = lessons[index];
    const status: SessionStatus = lesson
      ? lesson.status
      : index < course.completedLessons
        ? 'completed'
        : index === course.completedLessons && course.completedLessons < sessionCount
          ? 'in-progress'
          : 'not-started';
    const topicCount = getTopicCount(index);

    return {
      id: lesson?.id ?? `session-${index + 1}`,
      title: lesson?.title ?? sessionTitles[index] ?? `Session ${index + 1}`,
      status,
      sourceLesson: lesson,
      topics: Array.from({ length: topicCount }, (_, topicIndex) => ({
        id: `${lesson?.id ?? `session-${index + 1}`}-topic-${topicIndex + 1}`,
        title: topicTitles[topicIndex] ?? `Topic ${topicIndex + 1}`,
        status: status === 'completed' || (status === 'in-progress' && topicIndex === 0)
          ? status
          : 'not-started',
      })),
    };
  });
}

function StatusCircle({ status, size = 'md' }: { status: SessionStatus; size?: 'sm' | 'md' }) {
  const sizeClass = size === 'sm' ? 'h-5 w-5' : 'h-6 w-6';
  const iconSize = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4';

  if (status === 'completed') {
    return (
      <span className={`flex shrink-0 items-center justify-center rounded-full bg-[#009b7a] text-white ${sizeClass}`}>
        <Check className={iconSize} />
      </span>
    );
  }

  if (status === 'in-progress') {
    return <span className={`shrink-0 rounded-full border border-[#009b7a] bg-white ${sizeClass}`} />;
  }

  return <span className={`shrink-0 rounded-full border border-[#d7dee6] bg-white ${sizeClass}`} />;
}

function progressLabel(progress: number) {
  return progress === 100 ? 'Completed' : 'In Progress';
}

function formatLastActivity(date: string) {
  return `Last activity on ${date}`;
}

export default function CourseDetailsPage() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const course = mockCourses.find(c => c.id === courseId);
  const initialSessions = useMemo(() => (course ? buildSessions(course) : []), [course]);
  const [sessions, setSessions] = useState<CourseSession[]>(initialSessions);
  const [openSessions, setOpenSessions] = useState<string[]>([]);
  const [view, setView] = useState<CourseView>('overview');
  const [activeSessionId, setActiveSessionId] = useState<string>('');
  const [activeTopicId, setActiveTopicId] = useState<string>('');
  const [assignmentSubmissions, setAssignmentSubmissions] = useState<Record<string, AssignmentSubmission>>({});

  useEffect(() => {
    setSessions(initialSessions);
    setOpenSessions([]);
    setView('overview');
    setActiveSessionId(initialSessions[0]?.id ?? '');
    setActiveTopicId(initialSessions[0]?.topics[0]?.id ?? '');
    setAssignmentSubmissions({});
  }, [initialSessions]);

  if (!course) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <div className="text-center">
          <h1 className="mb-4 text-2xl font-semibold text-slate-900">Course not found</h1>
          <Link to="/" className="text-[#009fe3] hover:underline">
            Back to Courses
          </Link>
        </div>
      </div>
    );
  }

  const completedCount = sessions.filter(session => session.status === 'completed').length;
  const progress = Math.round((completedCount / sessions.length) * 100);
  const totalTopics = sessions.reduce((sum, session) => sum + session.topics.length, 0);
  const allSessionsOpen = sessions.length > 0 && openSessions.length === sessions.length;
  const activeSession = sessions.find(session => session.id === activeSessionId) ?? sessions[0];
  const activeTopic = activeSession?.topics.find(topic => topic.id === activeTopicId) ?? activeSession?.topics[0];
  const activeSessionIndex = sessions.findIndex(session => session.id === activeSession?.id);
  const activeTopicIndex = activeSession?.topics.findIndex(topic => topic.id === activeTopic?.id) ?? 0;
  const activeSectionContent = activeSession && activeTopic
    ? getSectionContent(activeTopic.title, activeSession, course.title)
    : null;
  const activeAssignmentSubmission = activeSession ? assignmentSubmissions[activeSession.id] : undefined;
  const activeAssignmentGraded = activeTopic?.title === 'Assignment' && activeTopic.status === 'completed';
  const activeAssignmentRequiresUpload = activeTopic?.title === 'Assignment' && !activeAssignmentSubmission;

  const markSessionStarted = (sessionId: string) => {
    setSessions(current =>
      current.map(session =>
        session.id === sessionId && session.status === 'not-started'
          ? {
              ...session,
              status: 'in-progress',
              topics: session.topics.map((topic, index) =>
                index === 0 ? { ...topic, status: 'in-progress' } : topic
              ),
            }
          : session
      )
    );
  };

  const handleOpenSessions = (values: string[]) => {
    values.filter(value => !openSessions.includes(value)).forEach(markSessionStarted);
    setOpenSessions(values);
  };

  const toggleAllSessions = () => {
    if (allSessionsOpen) {
      setOpenSessions([]);
      return;
    }

    handleOpenSessions(sessions.map(session => session.id));
  };

  const openReader = (sessionId = activeSession?.id, topicId?: string) => {
    if (!sessionId) return;
    const session = sessions.find(item => item.id === sessionId);
    const nextTopicId = topicId ?? session?.topics[0]?.id ?? '';
    markSessionStarted(sessionId);
    setActiveSessionId(sessionId);
    setActiveTopicId(nextTopicId);
    setOpenSessions(Array.from(new Set([...openSessions, sessionId])));
    setView('reader');
  };

  const goToTopic = (direction: 'previous' | 'next') => {
    if (!activeSession) return;

    if (direction === 'previous' && activeTopicIndex > 0) {
      setActiveTopicId(activeSession.topics[activeTopicIndex - 1].id);
      return;
    }

    if (direction === 'previous' && activeSessionIndex > 0) {
      const previousSession = sessions[activeSessionIndex - 1];
      setActiveSessionId(previousSession.id);
      setActiveTopicId(previousSession.topics[previousSession.topics.length - 1].id);
      return;
    }

    if (direction === 'next' && activeTopicIndex < activeSession.topics.length - 1) {
      setActiveTopicId(activeSession.topics[activeTopicIndex + 1].id);
      return;
    }

    if (direction === 'next' && activeSessionIndex < sessions.length - 1) {
      const nextSession = sessions[activeSessionIndex + 1];
      markSessionStarted(nextSession.id);
      setActiveSessionId(nextSession.id);
      setActiveTopicId(nextSession.topics[0].id);
    }
  };

  const markActiveComplete = () => {
    if (!activeSession || !activeTopic) return;

    setSessions(current =>
      current.map(session => {
        if (session.id !== activeSession.id) return session;

        const topics = session.topics.map(topic =>
          topic.id === activeTopic.id ? { ...topic, status: 'completed' as SessionStatus } : topic
        );
        const isComplete = topics.every(topic => topic.status === 'completed');

        return {
          ...session,
          status: isComplete ? 'completed' : 'in-progress',
          topics,
        };
      })
    );
  };

  const handleAssignmentUpload = (file: File | undefined) => {
    if (!file || !activeSession) return;

    setAssignmentSubmissions(current => ({
      ...current,
      [activeSession.id]: {
        fileName: file.name,
        submittedAt: new Date().toLocaleString(),
      },
    }));
  };

  if (view === 'reader' && activeSession && activeTopic) {
    return (
      <div className="min-h-screen bg-white text-slate-950">
        <div className="grid min-h-screen lg:grid-cols-[320px_1fr]">
          <aside className="border-r border-slate-200 bg-[#f8fafc] lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto">
            <div className="p-4 md:p-7">
              <button
                onClick={() => setView('overview')}
                className="mb-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-medium text-slate-700 shadow-sm hover:bg-slate-100"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Back to Course
              </button>
              <h1 className="text-2xl font-semibold leading-tight text-slate-950">
                {course.title}
              </h1>
              <div className="mt-7 h-1 bg-slate-200">
                <div className="h-full bg-[#009b7a]" style={{ width: `${progress}%` }} />
              </div>
              <p className="mt-3 text-xs font-medium text-slate-700">{progress}% Complete</p>
              <p className="mt-1 text-xs text-slate-600">{formatLastActivity(course.lastAccessed)}</p>
            </div>

            <Accordion.Root
              type="multiple"
              value={openSessions}
              onValueChange={handleOpenSessions}
              className="border-t border-slate-200"
            >
              {sessions.map((session, index) => (
                <Accordion.Item key={session.id} value={session.id} className="border-b border-slate-100">
                  <Accordion.Header>
                    <Accordion.Trigger className="group flex w-full items-center gap-3 bg-[#f3f8fc] px-5 py-4 text-left hover:bg-[#edf5fb]">
                      <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform group-data-[state=open]:rotate-90" />
                      <span className="min-w-0 flex-1 truncate text-sm text-slate-900">
                        Session {index + 1}: {session.title}
                      </span>
                      <span className="text-xs text-slate-700">{session.topics.length} Sections</span>
                      <StatusCircle status={session.status} size="sm" />
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                    <div className="bg-white">
                      {session.topics.map(topic => (
                        <button
                          key={topic.id}
                          onClick={() => openReader(session.id, topic.id)}
                          className={`flex w-full items-center gap-3 px-9 py-3 text-left text-xs transition-colors ${
                            activeTopic.id === topic.id ? 'bg-white text-[#009fe3]' : 'text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <ListChecks className="h-4 w-4 shrink-0 text-slate-500" />
                          <span className="min-w-0 flex-1 truncate">{topic.title}</span>
                          <StatusCircle status={topic.status} size="sm" />
                        </button>
                      ))}
                    </div>
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </aside>

          <main className="min-w-0 px-5 py-7 md:px-12 lg:px-20">
            <div className="mb-6 flex flex-col gap-4 border-b border-slate-200 pb-5 md:flex-row md:items-center md:justify-between">
              <div className="min-w-0 text-xs text-[#009fe3]">
                {course.title} &gt; Session {activeSessionIndex + 1}: {activeSession.title} &gt; {activeTopic.title}
              </div>
              <div className="flex items-center gap-1 self-start md:self-auto">
                <button
                  disabled={activeAssignmentRequiresUpload}
                  onClick={markActiveComplete}
                  className="rounded-md bg-[#009b7a] px-4 py-2 text-xs font-semibold text-white hover:bg-[#008b6e] disabled:cursor-not-allowed disabled:bg-slate-300"
                >
                  Complete
                </button>
                <button
                  onClick={() => goToTopic('previous')}
                  className="rounded-l-full bg-black px-4 py-2 text-white hover:bg-slate-800"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={() => goToTopic('next')}
                  className="rounded-r-full bg-black px-4 py-2 text-white hover:bg-slate-800"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <p className="mb-12 text-xs font-semibold uppercase text-slate-900">
              Lesson {activeSessionIndex + 1}, Topic {activeTopicIndex + 1}
            </p>

            <article className="mx-auto max-w-5xl">
              <h2 className="text-center text-3xl font-bold text-black md:text-4xl">
                {activeTopic.title}
              </h2>
              <div className="mx-auto mt-3 h-1 w-56 bg-[#ff5d61]" />

              <div className="mt-9">
                <div className="mb-2 flex items-end gap-2">
                  <span className="text-xs font-bold uppercase text-black">Lesson Progress</span>
                </div>
                <div className="h-1 bg-[#009b7a]" />
                <p className="mt-2 text-xs font-semibold text-[#009b7a]">
                  {activeTopic.status === 'completed' ? '100% Complete' : 'Started'}
                </p>
              </div>

              <section className="mt-8">
                <h3 className="w-fit border-b-4 border-[#18aeea] pb-2 text-2xl font-bold">
                  {activeSectionContent?.heading}
                </h3>
                <div className="mt-5 flex gap-5 bg-white p-5 shadow-xl shadow-slate-200">
                  <div className="w-3 shrink-0 bg-[#18aeea]" />
                  <p className="text-sm leading-7 text-slate-900">
                    {activeSectionContent?.intro}
                  </p>
                </div>
                <ul className="mt-6 space-y-3 text-sm leading-7">
                  {activeSectionContent?.points.map(point => (
                    <li key={point} className="flex gap-3">
                      <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FEB139]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {activeTopic.title === 'Assignment' && (
                  <div className="mt-8 rounded-xl border border-slate-200 bg-[#f8fbff] p-5 shadow-sm md:p-6">
                    {!activeAssignmentGraded ? (
                      <div className="grid gap-5 lg:grid-cols-[1fr_280px]">
                        <div>
                          <h4 className="text-xl font-semibold text-[#25476A]">Submit Your Assignment</h4>
                          <p className="mt-2 text-sm leading-6 text-slate-600">
                            Upload your completed work for Session {activeSessionIndex + 1}. Your mentor will review
                            the submission and share feedback after it is marked.
                          </p>

                          {activeAssignmentSubmission && (
                            <div className="mt-4 rounded-lg border border-[#38AAE1]/30 bg-white px-4 py-3 text-sm text-slate-700">
                              <p className="font-medium text-[#25476A]">{activeAssignmentSubmission.fileName}</p>
                              <p className="mt-1 text-xs text-slate-500">
                                Submitted on {activeAssignmentSubmission.submittedAt}
                              </p>
                            </div>
                          )}
                        </div>

                        <div className="rounded-lg border border-dashed border-slate-300 bg-white p-4 text-center">
                          <label className="flex min-h-36 cursor-pointer flex-col items-center justify-center gap-3 rounded-md transition-colors hover:bg-slate-50">
                            <Upload className="h-7 w-7 text-[#38AAE1]" />
                            <span className="text-sm font-medium text-[#25476A]">
                              {activeAssignmentSubmission ? 'Replace upload' : 'Upload file'}
                            </span>
                            <span className="text-xs text-slate-500">PDF, DOC, ZIP, or image</span>
                            <input
                              type="file"
                              className="sr-only"
                              onChange={event => handleAssignmentUpload(event.target.files?.[0])}
                            />
                          </label>
                          <button
                            disabled={!activeAssignmentSubmission}
                            onClick={markActiveComplete}
                            className="mt-4 w-full rounded-lg bg-[#38AAE1] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2498d2] disabled:cursor-not-allowed disabled:bg-slate-300"
                          >
                            Submit Assignment
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <div className="rounded-xl bg-[#eafaf0] p-5">
                          <h4 className="text-xl font-semibold text-[#25476A]">Assignment Graded</h4>
                          <p className="mt-2 text-sm leading-6 text-slate-700">
                            Your assignment has been reviewed and graded by your technical mentor.
                          </p>
                        </div>

                        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
                          <div className="space-y-4">
                            {[
                              ['Total Rating', 'Exceeding', 5],
                              ['Task Achievement', 'Exceeding', 5],
                              ['Code Functionality', 'Exceeding', 5],
                              ['Creativity & Problem Solving', 'Exceeding', 5],
                              ['Process & Timeliness', 'Exceeding', 5],
                              ['Code Quality & Readability', 'Meeting', 4],
                            ].map(([label, rating, stars]) => (
                              <div key={label} className="grid gap-2 text-sm sm:grid-cols-[1fr_auto_90px] sm:items-center">
                                <span className="font-medium text-slate-700">{label}</span>
                                <span className="flex gap-1">
                                  {Array.from({ length: 5 }, (_, index) => (
                                    <Star
                                      key={index}
                                      className={`h-4 w-4 ${
                                        index < Number(stars)
                                          ? 'fill-[#FEB139] text-[#FEB139]'
                                          : 'text-slate-300'
                                      }`}
                                    />
                                  ))}
                                </span>
                                <span className="text-sm font-medium text-[#ff5d61]">{rating}</span>
                              </div>
                            ))}
                          </div>

                          <div className="rounded-xl bg-[#edf6ff] p-5">
                            <div className="mb-4 flex items-center gap-2 text-[#25476A]">
                              <MessageSquareText className="h-5 w-5" />
                              <h4 className="text-lg font-semibold">Mentor Feedback</h4>
                            </div>
                            <p className="text-sm font-medium text-slate-800">Stephen Kaugi</p>
                            <p className="text-xs text-slate-500">Technical Mentor</p>
                            <p className="mt-4 text-sm leading-6 text-slate-700">
                              Strong work. Your submission shows clear understanding of the session task,
                              and the solution is well organized. For the next iteration, add short comments
                              that explain your key decisions so another learner can follow your process.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="mx-auto mt-5 aspect-[4/3] w-full max-w-md object-cover"
                />
                <p className="mt-5 text-sm leading-7">
                  Work through this section carefully, then use the navigation controls to move through the
                  rest of the session sections in order.
                </p>
              </section>

              <section className="mt-7">
                <h3 className="w-fit border-b-4 border-[#18aeea] pb-2 text-2xl font-bold">
                  Session Context
                </h3>
                <p className="mt-5 text-sm leading-7">
                  This content belongs to Session {activeSessionIndex + 1}: {activeSession.title}. Complete
                  every section in the session to move the session status from in progress to completed.
                </p>
              </section>
            </article>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <main className="mx-auto grid max-w-7xl gap-10 px-6 py-8 lg:grid-cols-[minmax(0,1fr)_360px]">
        <section className="min-w-0">
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <button
                onClick={() => navigate('/')}
                className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 shadow-sm transition-colors hover:bg-slate-50"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to Courses
              </button>
              <h1 className="text-2xl font-semibold text-slate-950">{course.title}</h1>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">{course.description}</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={toggleAllSessions}
                className="rounded-md border border-slate-200 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
              >
                {allSessionsOpen ? 'Collapse All' : 'Expand All'}
              </button>
            </div>
          </div>

          <Accordion.Root type="multiple" value={openSessions} onValueChange={handleOpenSessions} className="space-y-3">
            {sessions.map((session, index) => (
              <Accordion.Item key={session.id} value={session.id} className="overflow-hidden bg-[#f3f8fc]">
                <Accordion.Header>
                  <Accordion.Trigger className="group flex min-h-14 w-full items-center gap-4 px-5 py-3 text-left">
                    <Play className="h-3.5 w-3.5 shrink-0 fill-black text-black group-data-[state=open]:rotate-90" />
                    <span
                      className={`min-w-0 flex-1 truncate text-sm font-medium ${
                        index === 3 || index === 4 ? 'text-[#009fe3]' : 'text-black'
                      }`}
                    >
                      Session {index + 1}: {session.title}
                    </span>
                    <span className="text-xs font-medium text-[#009fe3]">
                      {session.topics.length > 1 ? `${session.topics.length} Sections` : ''}
                    </span>
                    <StatusCircle status={session.status} />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                  <div className="border-t border-white bg-white/70 px-7 py-2">
                    {session.topics.map(topic => (
                      <button
                        key={topic.id}
                        onClick={() => openReader(session.id, topic.id)}
                        className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm text-slate-700 hover:bg-white"
                      >
                        <ListChecks className="h-4 w-4 text-slate-500" />
                        <span className="flex-1">{topic.title}</span>
                        <StatusCircle status={topic.status} size="sm" />
                      </button>
                    ))}
                  </div>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </section>

        <aside className="lg:sticky lg:top-8 lg:self-start">
          <div className="overflow-hidden rounded-lg bg-white shadow-2xl shadow-slate-200">
            <img src={course.thumbnail} alt={course.title} className="aspect-[16/9] w-full object-cover" />
            <div className="p-4 md:p-7">
              <div className="mb-4 rounded-full bg-slate-50 px-4 py-3 text-center text-sm text-black">
                {progressLabel(progress)}
              </div>
              <button
                onClick={() => openReader(sessions.find(session => session.status !== 'completed')?.id ?? sessions[0]?.id)}
                className="mb-5 w-full rounded-full bg-[#12a6e8] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0898d6]"
              >
                Continue
              </button>
              <h2 className="mb-4 text-lg font-bold text-black">Course Includes</h2>
              <div className="space-y-4 text-sm text-black">
                <div className="flex items-center gap-3">
                  <FileText className="h-4 w-4" />
                  <span>{sessions.length} Lessons</span>
                </div>
                <div className="flex items-center gap-3">
                  <Menu className="h-4 w-4" />
                  <span>{totalTopics} Sections</span>
                </div>
                <div className="flex items-center gap-3">
                  <HelpCircle className="h-4 w-4" />
                  <span>1 Quiz</span>
                </div>
                <div className="flex items-center gap-3">
                  <Award className="h-4 w-4" />
                  <span>Course Certificate</span>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}
