/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  ChevronDown,
  Sparkles,
  ClipboardList,
  CalendarDays,
  Flame,
  Clock,
  ChevronRight,
  MessageSquare,
  Send,
  User,
  GraduationCap
} from 'lucide-react';
import { Course, TeacherFeedback } from '../types';
import { INITIAL_COURSES, TEACHER_FEEDBACK_ITEMS } from '../data';

export default function ParentPortal() {
  const [currentStudent, setCurrentStudent] = useState('Alex Miller');
  const [showStudentDropdown, setShowStudentDropdown] = useState(false);
  const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES);
  const [feedback, setFeedback] = useState<TeacherFeedback[]>(TEACHER_FEEDBACK_ITEMS);
  const [messageTeacherOpen, setMessageTeacherOpen] = useState(false);
  const [selectedTeacherName, setSelectedTeacherName] = useState('Mrs. Gable');
  const [composedMessage, setComposedMessage] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!composedMessage.trim()) return;

    setToastMessage(`Your message was securely sent to ${selectedTeacherName}!`);
    setComposedMessage('');
    setMessageTeacherOpen(false);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleOpenMessageModal = (teacher: string) => {
    setSelectedTeacherName(teacher);
    setMessageTeacherOpen(true);
  };

  return (
    <div className="space-y-6 relative text-left">
      {/* Toast Notice */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-950 text-white text-xs font-semibold px-4 py-3 rounded-xl border border-slate-800 shadow-xl flex items-center gap-2 animate-bounce">
          <Sparkles className="w-4 h-4 text-yellow-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Row: Switcher & AI wash Intelligence summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Student Selector */}
        <div className="lg:col-span-4 relative">
          <div className="bg-white border border-gray-100 p-2.5 rounded-full flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-3">
              <div className="relative shrink-0">
                <img
                  alt="Alex Miller"
                  src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=120"
                  className="w-10 h-10 rounded-full ring-2 ring-blue-600 ring-offset-2 object-cover"
                />
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-blue-600 rounded-full border-2 border-white"></div>
              </div>
              <div>
                <p className="text-[10px] text-blue-600 font-bold uppercase tracking-wider leading-none">Current Student</p>
                <p className="text-sm font-bold text-slate-800 mt-1">{currentStudent}</p>
              </div>
            </div>
            <button
              onClick={() => setShowStudentDropdown(!showStudentDropdown)}
              className="p-1.5 hover:bg-slate-50 rounded-full text-gray-400 transition-colors"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>

          {showStudentDropdown && (
            <div className="absolute top-full left-0 mt-2 w-full bg-white border border-gray-100 rounded-xl shadow-xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-1 duration-100">
              {['Alex Miller', 'Jamie Miller'].map((stud) => (
                <button
                  key={stud}
                  onClick={() => {
                    setCurrentStudent(stud);
                    setShowStudentDropdown(false);
                  }}
                  className="w-full text-left px-5 py-3 text-xs font-semibold text-gray-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
                >
                  {stud}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* AI Weekly Intelligence Summary */}
        <div className="lg:col-span-8">
          <div className="bg-blue-50/50 border border-blue-100 p-4 rounded-2xl flex items-start gap-4">
            <div className="p-2 bg-blue-50 rounded-lg shrink-0">
              <Sparkles className="w-4 h-4 text-blue-600" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-blue-800 flex items-center gap-1.5 uppercase tracking-wide leading-none mb-1 shadow-sm border border-transparent">
                Weekly Intelligence Summary
              </h3>
              <p className="text-xs text-gray-700 leading-relaxed font-sans mt-1.5">
                {currentStudent === 'Alex Miller' ? (
                  <>
                    Alex is showing great progress in <span className="font-semibold text-blue-600">Algebra</span> but should focus on <span className="font-semibold text-yellow-600">Physics lab reports</span> this weekend. Mastery in Trigonometry has improved by <strong className="text-blue-600">12%</strong>.
                  </>
                ) : (
                  <>
                    Jamie completed all elementary curriculum units. Excellent reading comprehension and focus on spelling arrays remains high.
                  </>
                )}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main split sections */}
      <div className="grid grid-cols-1 lg:grid-cols-10 gap-6 items-start">
        {/* Left Column (60%): Gradebook & Attendance visual logs */}
        <div className="lg:col-span-6 space-y-6">
          {/* Gradebook Grid */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-sm text-slate-900 flex items-center gap-2 uppercase tracking-wider">
                <ClipboardList className="w-4 h-4 text-blue-600" />
                <span>Gradebook</span>
              </h2>
              <button className="text-xs font-bold text-blue-600 hover:underline">View All Courses</button>
            </div>

            <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50 border-b border-gray-50 py-3">
                    <th className="px-5 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Subject</th>
                    <th className="px-5 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Current Grade</th>
                    <th className="px-5 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Attendance</th>
                    <th className="px-5 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider text-right">Trend</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {courses.map((course) => (
                    <tr key={course.id} className="hover:bg-slate-50 transition-colors duration-150">
                      <td className="px-5 py-3 text-xs font-bold text-slate-800">{course.name}</td>
                      <td className="px-5 py-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold border ${
                          course.grade.startsWith('A')
                            ? 'bg-green-50 border-green-100 text-green-600'
                            : 'bg-yellow-50 border-yellow-105 text-yellow-600'
                        }`}>
                          {course.grade}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-xs font-semibold text-gray-500">{course.attendance}%</td>
                      <td className={`px-5 py-3 text-right text-xs font-bold ${
                        course.trend === 'up' ? 'text-green-500' : course.trend === 'down' ? 'text-red-500' : 'text-gray-400'
                      }`}>
                        {course.trend === 'up' ? '↑' : course.trend === 'down' ? '↓' : '→'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Attendance visual grid logger */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-sm text-slate-900 flex items-center gap-2 uppercase tracking-wider">
                <CalendarDays className="w-4 h-4 text-blue-600" />
                <span>Attendance Log</span>
              </h2>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Last 14 Days</span>
            </div>

            <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm space-y-5">
              {/* Day slots layout log */}
              <div className="flex items-center justify-between gap-2 overflow-x-auto pb-2">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun', 'Mon', 'Tue'].map((day, idx) => {
                  const isWeekend = day === 'Sat' || day === 'Sun';
                  return (
                    <div key={idx} className="flex-1 flex flex-col items-center gap-2 min-w-[36px]">
                      <div
                        className={`w-full h-10 rounded-lg flex items-center justify-center text-white font-bold ${
                          isWeekend ? 'bg-slate-50 border border-gray-100 text-transparent' : 'bg-green-500'
                        }`}
                      >
                        {!isWeekend && '✓'}
                      </div>
                      <span className={`text-[10px] font-bold ${isWeekend ? 'text-gray-300' : 'text-gray-400'}`}>
                        {day}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Day streaks counter score bar */}
              <div className="mt-4 flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between pt-4 border-t border-gray-50 flex-wrap">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1 px-3 py-1 bg-orange-50 border border-orange-100 text-orange-600 rounded-xl shadow-sm shrink-0">
                    <Flame className="w-4 h-4 text-orange-500" />
                    <span className="text-base font-bold">12</span>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-800 leading-none">Day Streak Active</h4>
                    <p className="text-[10px] text-gray-400 mt-1">Excellent regular attendance habits.</p>
                  </div>
                </div>

                <div className="flex-1 max-w-xs w-full flex items-center gap-3">
                  <div className="flex-grow bg-slate-50 border border-gray-100 h-2.5 rounded-full overflow-hidden shrink-0">
                    <div className="bg-blue-600 h-full w-[85%]" style={{ width: '85%' }}></div>
                  </div>
                  <span className="text-[10px] font-bold text-slate-700 shrink-0 uppercase tracking-widest">
                    85% Target
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column (40%): Upcoming deadliness & teacher comments */}
        <div className="lg:col-span-4 space-y-6">
          {/* Upcoming Deadlines schedule cards */}
          <section>
            <h2 className="font-bold text-sm text-slate-900 flex items-center gap-2 mb-4 uppercase tracking-wider">
              <Clock className="w-4 h-4 text-orange-600" />
              <span>Upcoming Deadlines</span>
            </h2>

            <div className="space-y-2">
              {[
                { date: 'OCT 24', title: 'History Essay', desc: 'Modern Revolutions', bg: 'bg-red-50 text-red-600 border-red-100' },
                { date: 'OCT 27', title: 'Chemistry Quiz', desc: 'Periodic Table Mastery', bg: 'bg-orange-50 text-orange-600 border-orange-100' },
                { date: 'OCT 30', title: 'Math Problem Set', desc: 'Trigonometry Basics', bg: 'bg-blue-50 text-blue-600 border-blue-100' }
              ].map((dl) => (
                <div
                  key={dl.title}
                  className="bg-white border border-gray-100 rounded-xl p-3 flex items-center justify-between hover:border-blue-500 transition-colors shadow-sm cursor-pointer group"
                >
                  <div className="flex gap-4 items-center">
                    <div className={`w-12 h-12 rounded-xl flex flex-col items-center justify-center shrink-0 uppercase border font-bold text-xs ${dl.bg}`}>
                      <span className="text-[10px] opacity-75">{dl.date.split(' ')[0]}</span>
                      <span className="text-base leading-none tracking-tight">{dl.date.split(' ')[1]}</span>
                    </div>
                    <div>
                      <p className="font-bold text-xs text-slate-800 leading-none">{dl.title}</p>
                      <p className="text-[10px] text-gray-400 mt-1">{dl.desc}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-blue-500 transition-colors" />
                </div>
              ))}
            </div>
          </section>

          {/* Feedback comments section layout */}
          <section>
            <h2 className="font-bold text-sm text-slate-900 flex items-center gap-2 mb-4 uppercase tracking-wider">
              <MessageSquare className="w-4 h-4 text-blue-600" />
              <span>Recent Feedback</span>
            </h2>

            <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
              <div className="divide-y divide-gray-50 text-slate-800 text-xs">
                {feedback.map((f) => (
                  <div key={f.id} className="p-4 space-y-3">
                    <div className="flex items-center gap-3">
                      <img
                        alt={f.teacherName}
                        src={f.avatar}
                        className="w-8 h-8 rounded-full object-cover border border-gray-105 shrink-0"
                      />
                      <div>
                        <p className="font-bold text-slate-900 leading-none">{f.teacherName}</p>
                        <p className="text-[9px] text-gray-400 uppercase tracking-widest mt-0.5">{f.subject}</p>
                      </div>
                    </div>
                    <p className="text-gray-600 italic leading-relaxed font-sans mt-2">"{f.comment}"</p>
                    <p className="text-[9px] text-gray-400 mt-1">{f.time}</p>
                  </div>
                ))}
              </div>

              {/* Message composer button trigger */}
              <div className="p-4 bg-slate-50 border-t border-gray-50 shadow-inner">
                <button
                  onClick={() => handleOpenMessageModal('Mrs. Gable')}
                  className="w-full bg-white hover:bg-slate-50 border border-blue-600 text-blue-600 font-bold text-xs py-3 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95 shadow-sm select-none"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Message Teacher</span>
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Message Teacher Dialog modal */}
      {messageTeacherOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white border border-gray-100 p-6 rounded-2xl max-w-sm w-full shadow-2xl text-left animate-in fade-in zoom-in-95 duration-150">
            <h3 className="font-bold text-sm text-slate-900 flex items-center gap-1.5 mb-1.5">
              <MessageSquare className="w-5 h-5 text-blue-600" />
              <span>Message: {selectedTeacherName}</span>
            </h3>
            <p className="text-xs text-gray-400">
              Your inquiry will be sent directly to the instructor regarding student <span className="font-semibold text-slate-800">{currentStudent}</span>.
            </p>

            <form onSubmit={handleSendMessage} className="mt-4 space-y-4">
              <div>
                <label className="text-[10px] font-bold uppercase text-gray-400 block mb-1">Select Teacher Profile</label>
                <select
                  value={selectedTeacherName}
                  onChange={(e) => setSelectedTeacherName(e.target.value)}
                  className="w-full text-xs p-2.5 bg-slate-50 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500"
                >
                  {feedback.map((f) => (
                    <option key={f.id} value={f.teacherName}>
                      {f.teacherName} ({f.subject})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase text-gray-400 block mb-1">Inquiry Body</label>
                <textarea
                  rows={4}
                  placeholder={`Hi ${selectedTeacherName}, I would love to check on ${currentStudent}'s academic progress or syllabus materials...`}
                  value={composedMessage}
                  onChange={(e) => setComposedMessage(e.target.value)}
                  className="w-full text-xs p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500"
                  required
                ></textarea>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setMessageTeacherOpen(false)}
                  className="flex-1 border border-gray-200 text-gray-500 text-xs font-semibold py-2 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold py-2 rounded-lg shadow-sm flex items-center justify-center gap-1"
                >
                  <Send className="w-3 h-3" />
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
