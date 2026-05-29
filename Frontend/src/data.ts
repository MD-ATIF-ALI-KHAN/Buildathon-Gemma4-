/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  Course,
  StudyTask,
  StudentRosterItem,
  DepartmentAlert,
  EngagementAuditItem,
  TeacherFeedback,
  QuizQuestion
} from './types';

export const INITIAL_COURSES: Course[] = [
  {
    id: 'math',
    name: 'Calculus II',
    subject: 'MATHEMATICS',
    progress: 75,
    nextSession: '10:30 AM',
    grade: 'A',
    attendance: 98,
    trend: 'up'
  },
  {
    id: 'physics',
    name: 'Advanced Physics',
    subject: 'SCIENCE',
    progress: 40,
    nextSession: 'Tomorrow',
    grade: 'B+',
    attendance: 94,
    trend: 'flat'
  },
  {
    id: 'english',
    name: 'World Literature',
    subject: 'ENGLISH',
    progress: 90,
    nextSession: '1:15 PM',
    grade: 'A-',
    attendance: 100,
    trend: 'up'
  },
  {
    id: 'chemistry',
    name: 'Organic Chemistry',
    subject: 'CHEMISTRY',
    progress: 65,
    nextSession: '3:00 PM',
    grade: 'B',
    attendance: 92,
    trend: 'down'
  }
];

export const INITIAL_TASKS: StudyTask[] = [
  {
    id: 'task-1',
    time: '09:00 AM',
    title: 'Take Algebra Quiz',
    description: 'Focus on quadratic equations. AI expects a 15% improvement.',
    subjectBadge: 'MATHEMATICS',
    iconType: 'quiz',
    submitted: false
  },
  {
    id: 'task-2',
    time: '11:30 AM',
    title: 'Review Physics Notes',
    description: "Prepare for the 'Thermodynamics' lab session tomorrow.",
    iconType: 'notes',
    submitted: false
  },
  {
    id: 'task-3',
    time: '02:00 PM',
    title: 'Submit Draft: World Lit',
    description: 'Chapter 4 synthesis essay due by end of day.',
    iconType: 'essay',
    submitted: false
  }
];

export const INITIAL_ROSTER: StudentRosterItem[] = [
  {
    id: 'st-1',
    name: 'Alexander Wright',
    email: 'alex.w@student.edu',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=120',
    isPresent: true,
    grade: 'A-',
    score: 91,
    trend: 'up',
    hasAlert: false
  },
  {
    id: 'st-2',
    name: 'Maya Rodriguez',
    email: 'maya.r@student.edu',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120',
    isPresent: true,
    grade: 'B+',
    score: 87,
    trend: 'flat',
    hasAlert: false
  },
  {
    id: 'st-3',
    name: 'Ethan Brooks',
    email: 'ethan.b@student.edu',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120',
    isPresent: false,
    grade: 'C-',
    score: 72,
    trend: 'down',
    hasAlert: true
  },
  {
    id: 'st-4',
    name: 'Sarah Jenkins',
    email: 'sarah.j@student.edu',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=120',
    isPresent: true,
    grade: 'A',
    score: 96,
    trend: 'up',
    hasAlert: false
  },
  {
    id: 'st-5',
    name: 'David Kim',
    email: 'david.k@student.edu',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120',
    isPresent: true,
    grade: 'B',
    score: 83,
    trend: 'flat',
    hasAlert: false
  },
  {
    id: 'st-6',
    name: 'Olivia Martinez',
    email: 'olivia.m@student.edu',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=120',
    isPresent: false,
    grade: 'D+',
    score: 68,
    trend: 'down',
    hasAlert: true
  }
];

export const DEPARTMENT_ALERTS: DepartmentAlert[] = [
  { name: 'English Literature', compliance: 62, status: 'Priority 1' },
  { name: 'History & Social Studies', compliance: 74, status: 'Priority 2' },
  { name: 'Mathematics', compliance: 91, status: 'Stable' },
  { name: 'Physical Sciences', compliance: 96, status: 'Optimal' }
];

export const ENGAGEMENT_AUDIT_ITEMS: EngagementAuditItem[] = [
  {
    id: 'audit-1',
    name: 'James Davenport',
    subject: '12th Grade History',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=120',
    issue: 'Missing Syllabus',
    lastActivity: '8 days ago'
  },
  {
    id: 'audit-2',
    name: 'Linda Wu',
    subject: 'AP English Language',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120',
    issue: 'Grades Pending (42)',
    lastActivity: '5 days ago'
  },
  {
    id: 'audit-3',
    name: 'Robert Klein',
    subject: 'Modern Literature',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=120',
    issue: 'Syllabus Draft Only',
    lastActivity: '2 days ago'
  }
];

export const TEACHER_FEEDBACK_ITEMS: TeacherFeedback[] = [
  {
    id: 'f-1',
    teacherName: 'Mrs. Gable',
    subject: 'ENGLISH LITERATURE',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120',
    comment: "Alex participated excellently in today's seminar. His analysis of the theme was particularly insightful.",
    time: '2 hours ago'
  },
  {
    id: 'f-2',
    teacherName: 'Mr. Henderson',
    subject: 'CHEMISTRY',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=120',
    comment: 'Needs to focus on safety protocols in lab reports, but overall understanding of stoichiometry is solid.',
    time: 'Yesterday'
  }
];

export const ASSESSMENT_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-8',
    number: 'Question 08',
    level: 'Intermediate',
    questionText: 'Given a triangle with sides a = 7, b = 8, and angle C = 60°, what is the length of side c?',
    options: [
      { key: 'A', text: '√57 ≈ 7.55 units' },
      { key: 'B', text: '√113 ≈ 10.63 units' },
      { key: 'C', text: '√129 ≈ 11.36 units' },
      { key: 'D', text: '√33 ≈ 5.74 units' }
    ],
    correctAnswer: 'A',
    hint: 'Think about the Law of Cosines here: c² = a² + b² - 2ab cos(C). Try plugging in your values for a, b, and the angle C (cos(60°) = 0.5).'
  },
  {
    id: 'q-9',
    number: 'Question 09',
    level: 'Advanced',
    questionText: 'Evaluate the limit as x approaches 0 of sin(5x) / (3x).',
    options: [
      { key: 'A', text: '1' },
      { key: 'B', text: '5/3' },
      { key: 'C', text: '3/5' },
      { key: 'D', text: '0' }
    ],
    correctAnswer: 'B',
    hint: 'Use the standard algebraic limit formula: the limit as u approaches 0 of sin(u)/u is equal to 1.'
  }
];
