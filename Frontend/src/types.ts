/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Course {
  id: string;
  name: string;
  subject: string;
  progress: number;
  nextSession: string;
  grade: string;
  attendance: number;
  trend: 'up' | 'flat' | 'down';
}

export interface StudyTask {
  id: string;
  time: string;
  title: string;
  description: string;
  subjectBadge?: string;
  iconType: 'quiz' | 'notes' | 'essay';
  submitted?: boolean;
}

export interface StudentRosterItem {
  id: string;
  name: string;
  email: string;
  avatar: string;
  isPresent: boolean;
  grade: string;
  score: number;
  trend: 'up' | 'flat' | 'down';
  hasAlert: boolean;
}

export interface DepartmentAlert {
  name: string;
  compliance: number;
  status: 'Priority 1' | 'Priority 2' | 'Stable' | 'Optimal';
}

export interface EngagementAuditItem {
  id: string;
  name: string;
  subject: string;
  avatar: string;
  issue: string;
  lastActivity: string;
}

export interface TeacherFeedback {
  id: string;
  teacherName: string;
  subject: string;
  avatar: string;
  comment: string;
  time: string;
}

export interface QuizQuestion {
  id: string;
  number: string;
  level: string;
  questionText: string;
  options: {
    key: 'A' | 'B' | 'C' | 'D';
    text: string;
  }[];
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  hint: string;
}

export type LMSUserRole = 'student' | 'assessment' | 'teacher' | 'principal' | 'parent';
