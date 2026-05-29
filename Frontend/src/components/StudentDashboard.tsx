/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Clock, PlusCircle, CheckCircle2, AlertCircle, Sparkles, BookOpen, AlertTriangle } from 'lucide-react';
import { Course, StudyTask } from '../types';

interface StudentDashboardProps {
  initialCourses: Course[];
  initialTasks: StudyTask[];
}

export default function StudentDashboard({ initialCourses, initialTasks }: StudentDashboardProps) {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [tasks, setTasks] = useState<StudyTask[]>(initialTasks);
  const [isNewCourseOpen, setIsNewCourseOpen] = useState(false);
  const [newCourseName, setNewCourseName] = useState('');
  const [newCourseSubject, setNewCourseSubject] = useState('MATHEMATICS');
  const [showNotification, setShowNotification] = useState<string | null>(null);

  // Dynamic status triggers
  const handleTaskSubmit = (taskId: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === taskId) {
          triggerNotification(`Submitted: ${t.title}!`);
          return { ...t, submitted: true };
        }
        return t;
      })
    );
  };

  const triggerNotification = (message: string) => {
    setShowNotification(message);
    setTimeout(() => setShowNotification(null), 3000);
  };

  const handleCreateCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCourseName.trim()) return;

    const newCourse: Course = {
      id: `course-${Date.now()}`,
      name: newCourseName,
      subject: newCourseSubject,
      progress: 0,
      nextSession: 'TBD',
      grade: 'N/A',
      attendance: 100,
      trend: 'flat'
    };

    setCourses((prev) => [...prev, newCourse]);
    setNewCourseName('');
    setIsNewCourseOpen(false);
    triggerNotification(`Enrolled in ${newCourseName} successfully!`);
  };

  return (
    <div className="relative">
      {/* Toast Notification */}
      {showNotification && (
        <div className="fixed bottom-20 right-6 z-50 bg-slate-900 border border-slate-800 text-white text-xs font-semibold px-4 py-3 rounded-xl shadow-lg flex items-center gap-2 animate-bounce">
          <Sparkles className="w-4 h-4 text-yellow-400" />
          <span>{showNotification}</span>
        </div>
      )}

      {/* Main Container */}
      <div className="space-y-6">
        {/* Daily Focus Banner (AI Generated Wash) */}
        <section className="relative overflow-hidden bg-blue-50 border border-blue-100 rounded-2xl p-6 shadow-sm">
          <div className="absolute top-4 right-4 text-blue-600 animate-pulse">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="max-w-2xl text-left">
            <h1 className="text-sm font-bold uppercase tracking-wider text-blue-800 flex items-center gap-1">
              <Sparkles className="w-4 h-4 text-blue-600 inline" /> Daily Focus
            </h1>
            <p className="text-gray-700 text-sm mt-2 leading-relaxed">
              Good morning, <span className="font-semibold text-slate-900">Alex</span>. Based on your upcoming exams, today you should focus on{' '}
              <span className="text-blue-600 font-bold">Algebraic Functions</span> and completing your{' '}
              <span className="text-blue-600 font-bold">Physics Lab Report</span>. You've completed{' '}
              <span className="font-bold text-slate-900">65% of your weekly goals</span>—keep going!
            </p>
          </div>
        </section>

        {/* Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column (60%): My Classes Grid */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="font-bold text-lg text-slate-800 tracking-tight">My Classes</h2>
              <button className="text-blue-600 text-xs font-bold hover:underline">View All</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {courses.map((course) => {
                // SVG circular parameters
                const radius = 28;
                const strokeWidth = 4;
                const circ = 2 * Math.PI * radius; // 175.9
                const strokeDashoffset = circ - (circ * course.progress) / 100;

                return (
                  <div
                    key={course.id}
                    className="bg-white border border-gray-100 hover:border-blue-500 transition-all duration-200 rounded-2xl p-5 flex flex-col justify-between h-44 shadow-sm"
                  >
                    <div className="flex justify-between items-start">
                      <div className="text-left">
                        <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                          {course.subject}
                        </span>
                        <h3 className="font-bold text-sm text-slate-800 mt-1 leading-tight">{course.name}</h3>
                      </div>
                      
                      {/* Interactive Circular Progress Container */}
                      <div className="relative flex items-center justify-center w-14 h-14">
                        <svg className="w-full h-full transform -rotate-90">
                          <circle
                            cx="28"
                            cy="28"
                            r={radius}
                            fill="transparent"
                            stroke="#f1f5f9"
                            strokeWidth={strokeWidth}
                          />
                          <circle
                            cx="28"
                            cy="28"
                            r={radius}
                            fill="transparent"
                            stroke="#2563eb"
                            strokeWidth={strokeWidth}
                            strokeDasharray={circ}
                            strokeDashoffset={strokeDashoffset}
                            strokeLinecap="round"
                            className="transition-all duration-300"
                          />
                        </svg>
                        <span className="absolute text-[10px] font-bold text-blue-600 font-sans">
                          {course.progress}%
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-gray-400 text-xs">
                      <Clock className="w-3.5 h-3.5 text-blue-500" />
                      <span className="font-medium text-gray-500">Next: {course.nextSession}</span>
                    </div>
                  </div>
                );
              })}

              {/* Enroll in New Course Dotted Outline Holder */}
              <button
                onClick={() => setIsNewCourseOpen(true)}
                className="border-2 border-dashed border-gray-200 hover:border-blue-500 hover:bg-slate-50 transition-colors cursor-pointer rounded-2xl flex flex-col items-center justify-center gap-2 h-44 text-gray-400 hover:text-blue-600 p-5 group shadow-sm bg-white"
              >
                <PlusCircle className="w-7 h-7 text-gray-300 group-hover:text-blue-500 transition-colors" />
                <span className="text-xs font-semibold">Enroll in New Course</span>
              </button>
            </div>
          </div>

          {/* Right Column (40%): Study Plan Timeline */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="font-bold text-lg text-slate-800 tracking-tight">Study Plan</h2>
              <span className="bg-blue-50 text-blue-700 border border-blue-100 px-2 py-0.5 rounded text-[10px] font-extrabold flex items-center gap-1 uppercase tracking-wider">
                <Sparkles className="w-3 h-3 text-blue-600 inline" /> Adaptive
              </span>
            </div>

            <div className="bg-white border border-gray-100 rounded-2xl p-5 relative shadow-sm">
              {/* Timeline Connector Line */}
              <div className="absolute left-9 top-8 bottom-8 w-[1px] bg-slate-100"></div>

              {/* Work Items */}
              <div className="space-y-6 text-left">
                {tasks.map((task) => (
                  <div key={task.id} className="flex gap-4 relative">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center z-10 shrink-0 ${
                        task.submitted
                          ? 'bg-green-100 text-green-600'
                          : 'bg-blue-100 text-blue-600'
                      }`}
                    >
                      {task.submitted ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : (
                        <BookOpen className="w-4 h-4" />
                      )}
                    </div>

                    <div className="flex-1 pb-4 border-b border-gray-100 last:border-none">
                      <p className={`text-[10px] font-bold ${task.submitted ? 'text-green-600' : 'text-blue-600'}`}>
                        {task.time} {task.submitted && '• Completed'}
                      </p>
                      <h4 className="font-bold text-xs text-slate-800 mt-0.5">{task.title}</h4>
                      <p className="text-xs text-gray-400 mt-1 leading-relaxed">{task.description}</p>
                      
                      {task.subjectBadge && (
                        <span className="inline-block mt-2 px-1.5 py-0.5 bg-blue-50 border border-blue-100 rounded text-[9px] font-bold text-blue-600 uppercase tracking-wider">
                          {task.subjectBadge}
                        </span>
                      )}

                      {!task.submitted && task.iconType === 'essay' && (
                        <button
                          onClick={() => handleTaskSubmit(task.id)}
                          className="mt-3 text-xs font-bold leading-normal bg-blue-600 text-white rounded-lg px-3 py-1.5 hover:bg-blue-700 transition-colors shadow-sm select-none"
                        >
                          Submit Now
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Late Submission warning alert block */}
            <div className="bg-red-50 border border-red-100 text-red-800 p-4 rounded-2xl flex items-start gap-4 text-left shadow-sm">
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <div>
                <h5 className="text-xs font-bold">Late Submission</h5>
                <p className="text-xs text-red-700 mt-0.5">Chemistry Lab report was due 3 hours ago.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enroll in New Course Modal */}
      {isNewCourseOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white border border-gray-100 p-6 rounded-2xl max-w-sm w-full shadow-2xl text-left animate-in fade-in zoom-in-95 duration-150">
            <h3 className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-blue-600" />
              <span>Enroll in a New Course</span>
            </h3>
            <p className="text-xs text-gray-400 mt-1">Select class credentials to expand your K-12 learning curriculum.</p>

            <form onSubmit={handleCreateCourse} className="mt-4 space-y-3">
              <div>
                <label className="text-[10px] font-bold uppercase text-gray-400 block mb-1">Course Name</label>
                <input
                  type="text"
                  placeholder="e.g. AP World History, Algebra I"
                  value={newCourseName}
                  onChange={(e) => setNewCourseName(e.target.value)}
                  className="w-full text-xs p-2.5 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase text-gray-400 block mb-1">Subject Domain</label>
                <select
                  value={newCourseSubject}
                  onChange={(e) => setNewCourseSubject(e.target.value)}
                  className="w-full text-xs p-2.5 bg-slate-50 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500"
                >
                  <option value="MATHEMATICS">MATHEMATICS</option>
                  <option value="SCIENCE">SCIENCE</option>
                  <option value="ENGLISH">ENGLISH</option>
                  <option value="HISTORY">HISTORY</option>
                  <option value="CHEMISTRY">CHEMISTRY</option>
                </select>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsNewCourseOpen(false)}
                  className="flex-1 border border-gray-200 text-gray-500 text-xs font-semibold py-2 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white text-xs font-semibold py-2 rounded-lg hover:bg-blue-700 shadow-sm"
                >
                  Confirm Enrollment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
