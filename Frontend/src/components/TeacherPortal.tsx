/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import { useState } from 'react';
import {
  AlertTriangle,
  MessageSquare,
  ClipboardList,
  Search,
  SlidersHorizontal,
  TrendingUp,
  Sparkles,
  MoreVertical,
  Flag,
  UserCheck
} from 'lucide-react';
import { StudentRosterItem } from '../types';
import { INITIAL_ROSTER } from '../data';

export default function TeacherPortal() {
  const [roster, setRoster] = useState<StudentRosterItem[]>(INITIAL_ROSTER);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClass, setSelectedClass] = useState('Grade 11: Advanced Mathematics');
  const [showClassDropdown, setShowClassDropdown] = useState(false);
  const [lateGradesCount, setLateGradesCount] = useState(5);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Dynamic Toggle attendance state
  const handleToggleAttendance = (id: string) => {
    setRoster((prev) =>
      prev.map((student) => {
        if (student.id === id) {
          const nextState = !student.isPresent;
          return { ...student, isPresent: nextState };
        }
        return student;
      })
    );
  };

  // Dynamic Grade update
  const handleGradeChange = (id: string, newGrade: string) => {
    setRoster((prev) =>
      prev.map((student) => {
        if (student.id === id) {
          // Mocking percentage update with grade mappings
          let score = student.score;
          if (newGrade.startsWith('A')) score = 91;
          else if (newGrade.startsWith('B')) score = 84;
          else if (newGrade.startsWith('C')) score = 73;
          else if (newGrade.startsWith('D')) score = 65;
          return { ...student, grade: newGrade, score };
        }
        return student;
      })
    );
  };

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Filtered Roster
  const filteredRoster = roster.filter(
    (student) =>
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 relative text-left select-none">
      {/* Toast Notice */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-950 text-white text-xs font-semibold px-4 py-3 rounded-xl shadow-lg border border-slate-800 flex items-center gap-2 animate-bounce">
          <Sparkles className="w-4 h-4 text-yellow-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Class Selector Dropdown row */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative">
          <button
            onClick={() => setShowClassDropdown(!showClassDropdown)}
            className="flex items-center gap-2 bg-white border border-gray-100 hover:border-blue-500 hover:bg-slate-50 px-4 py-2 rounded-xl text-xs font-bold text-slate-800 shadow-sm transition-colors"
          >
            <span>{selectedClass}</span>
            <span className="text-gray-400 text-[10px] uppercase font-mono select-none">▼</span>
          </button>

          {showClassDropdown && (
            <div className="absolute left-0 mt-2 w-64 bg-white border border-gray-100 rounded-xl shadow-xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-1 duration-100">
              {['Grade 11: Advanced Mathematics', 'Grade 10: Geometry Essentials', 'Grade 12: Calculus AB', 'AP Statistics'].map((cls) => (
                <button
                  key={cls}
                  onClick={() => {
                    setSelectedClass(cls);
                    setShowClassDropdown(false);
                  }}
                  className="w-full text-left px-4 py-2.5 text-xs text-stone-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
                >
                  {cls}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="hidden lg:flex items-center gap-1 bg-yellow-50 text-yellow-800 border border-yellow-100 px-3 py-1 rounded-full text-[10px] font-bold">
          <AlertTriangle className="w-3.5 h-3.5 mt-0.5 inline shrink-0" />
          <span>7 Critical Issues Block active tasks</span>
        </div>
      </section>

      {/* Action Required Column Counts widgets */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-sm text-slate-900 uppercase tracking-wider">Action Required</h2>
          <span className="bg-red-50 text-red-600 border border-red-100 px-2 py-0.5 rounded-lg text-[10px] font-extrabold uppercase tracking-widest">
            {lateGradesCount + 2} Pending Items
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div
            onClick={() => {
              if (lateGradesCount > 0) {
                setLateGradesCount(0);
                triggerToast('All pending grades cleared!');
              }
            }}
            className="bg-white border border-gray-100 hover:border-red-500 rounded-2xl p-4 flex items-start gap-4 transition-all cursor-pointer group shadow-sm"
          >
            <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center text-red-600 group-hover:scale-105 transition-transform shrink-0">
              <ClipboardList className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Late Grades</p>
              <p className="text-sm font-bold text-slate-800 mt-1">{lateGradesCount} Pending</p>
            </div>
          </div>

          <div className="bg-white border border-gray-100 hover:border-red-500 rounded-2xl p-4 flex items-start gap-4 transition-all cursor-pointer group shadow-sm">
            <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center text-red-600 group-hover:scale-105 transition-transform shrink-0">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Attendance Alerts</p>
              <p className="text-sm font-bold text-slate-800 mt-1">2 Critical</p>
            </div>
          </div>

          <div className="bg-white border border-gray-100 hover:border-blue-500 rounded-2xl p-4 flex items-start gap-4 transition-all cursor-pointer group shadow-sm">
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 group-hover:scale-105 transition-transform shrink-0">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Parent Queries</p>
              <p className="text-sm font-bold text-slate-800 mt-1">3 Unread</p>
            </div>
          </div>

          <div className="bg-white border border-gray-100 hover:border-blue-500 rounded-2xl p-4 flex items-start gap-4 transition-all cursor-pointer group shadow-sm">
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 group-hover:scale-105 transition-transform shrink-0">
              <ClipboardList className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">New Submissions</p>
              <p className="text-sm font-bold text-slate-800 mt-1">12 Today</p>
            </div>
          </div>
        </div>
      </section>

      {/* Class Health Heatmap Layout */}
      <section className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
        <div className="p-5 border-b border-gray-50 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-blue-600" />
            <h2 className="font-bold text-sm text-slate-900">Class Health: Mastery Heatmap</h2>
          </div>

          <div className="flex gap-4">
            <div className="flex items-center gap-1.5 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
              <div className="w-2.5 h-2.5 rounded-sm bg-blue-100"></div>
              <span>Low</span>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
              <div className="w-2.5 h-2.5 rounded-sm bg-blue-400"></div>
              <span>Mid</span>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
              <div className="w-2.5 h-2.5 rounded-sm bg-blue-600"></div>
              <span>Mastery</span>
            </div>
          </div>
        </div>

        <div className="p-6 overflow-x-auto">
          <div className="min-w-[640px] grid grid-cols-[120px_1fr] gap-4">
            {/* Rows Heading Names */}
            <div className="flex flex-col gap-2 py-1 text-left font-semibold text-xs text-gray-500 justify-around">
              <div className="h-10 flex items-center">Algebra</div>
              <div className="h-10 flex items-center">Geometry</div>
              <div className="h-10 flex items-center">Calculus</div>
            </div>

            {/* Simulated Heatmap Rows with click interactions to see stats */}
            <div className="space-y-2">
              {/* Algebra Row */}
              <div className="grid grid-cols-12 gap-1.5">
                {[92, 88, 95, 78, 91, 96, 68, 85, 93, 58, 94, 91].map((pct, idx) => {
                  const getShade = (v: number) => {
                    if (v > 90) return 'bg-blue-600 hover:brightness-110';
                    if (v > 70) return 'bg-blue-400 hover:brightness-110';
                    return 'bg-blue-100 hover:brightness-95';
                  };
                  return (
                    <div
                      key={idx}
                      className={`h-10 rounded-sm transition-all cursor-pointer ${getShade(pct)}`}
                      title={`Algebra Unit ${idx + 1}: ${pct}% Mastery`}
                      onClick={() => triggerToast(`Algebra Unit ${idx + 1} score: ${pct}%`)}
                    ></div>
                  );
                })}
              </div>

              {/* Geometry Row */}
              <div className="grid grid-cols-12 gap-1.5">
                {[55, 62, 74, 91, 95, 42, 58, 88, 92, 90, 68, 78].map((pct, idx) => {
                  const getShade = (v: number) => {
                    if (v > 90) return 'bg-blue-600 hover:brightness-110';
                    if (v > 70) return 'bg-blue-400 hover:brightness-110';
                    return 'bg-blue-100 hover:brightness-95';
                  };
                  return (
                    <div
                      key={idx}
                      className={`h-10 rounded-sm transition-all cursor-pointer ${getShade(pct)}`}
                      title={`Geometry Unit ${idx + 1}: ${pct}% Mastery`}
                      onClick={() => triggerToast(`Geometry Unit ${idx + 1} score: ${pct}%`)}
                    ></div>
                  );
                })}
              </div>

              {/* Calculus Row */}
              <div className="grid grid-cols-12 gap-1.5">
                {[96, 91, 93, 90, 64, 48, 91, 62, 94, 88, 91, 92].map((pct, idx) => {
                  const getShade = (v: number) => {
                    if (v > 90) return 'bg-blue-600 hover:brightness-110';
                    if (v > 70) return 'bg-blue-400 hover:brightness-110';
                    return 'bg-blue-100 hover:brightness-95';
                  };
                  return (
                    <div
                      key={idx}
                      className={`h-10 rounded-sm transition-all cursor-pointer ${getShade(pct)}`}
                      title={`Calculus Unit ${idx + 1}: ${pct}% Mastery`}
                      onClick={() => triggerToast(`Calculus Unit ${idx + 1} score: ${pct}%`)}
                    ></div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="min-w-[640px] pl-[120px] flex justify-between text-[10px] text-gray-400 font-bold uppercase tracking-wider mt-4">
            <span>Unit 1</span>
            <span>Unit 3</span>
            <span>Unit 6</span>
            <span>Unit 9</span>
            <span>Unit 12</span>
          </div>
        </div>

        {/* AI lagging unit notification banner footer block */}
        <div className="bg-[#eff6ff]/30 p-4 border-t border-gray-50 flex items-center justify-between gap-4 flex-wrap text-left">
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-blue-600" />
            <p className="text-xs text-gray-600 leading-normal">
              <strong className="text-blue-700">AI Insight:</strong> Class proficiency in <span className="font-semibold text-slate-800">Geometry Unit 6</span> is lagging. Consider triggering a custom adaptive review quiz.
            </p>
          </div>
          
          <button
            onClick={() => triggerToast('Successfully scheduled Trigonometry Adaptive Review session!')}
            className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-1.5 px-3.5 rounded-lg shadow-sm font-sans"
          >
            Schedule Review
          </button>
        </div>
      </section>

      {/* Roster database table */}
      <section className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
        <div className="p-5 border-b border-gray-50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <h2 className="font-bold text-sm text-slate-900">Student Roster</h2>
            <span className="text-gray-200 block">|</span>
            <span className="text-xs font-semibold text-gray-400">{filteredRoster.length} Students Enrolled</span>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            {/* Search filter row */}
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search student name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs border border-gray-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500 max-w-full"
              />
            </div>

            <button className="flex items-center gap-2 border border-gray-200 text-gray-500 hover:text-slate-800 rounded-xl p-2 bg-white text-xs font-semibold">
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filter</span>
            </button>
          </div>
        </div>

        {/* Database table records layer */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-gray-50 py-3">
                <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Student Name</th>
                <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Attendance</th>
                <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Current Grade</th>
                <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Performance</th>
                <th className="p-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredRoster.map((student) => (
                <tr key={student.id} className="hover:bg-slate-50 transition-colors duration-150">
                  {/* Avatar and name */}
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img
                        alt={student.name}
                        src={student.avatar}
                        className={`w-10 h-10 rounded-full object-cover border ${
                          student.hasAlert ? 'border-red-300' : 'border-gray-200'
                        }`}
                      />
                      <div>
                        <p className="font-bold text-xs text-slate-900 leading-none">{student.name}</p>
                        <p className="text-[10px] text-gray-400 mt-1">{student.email}</p>
                      </div>
                    </div>
                  </td>

                  {/* Attendance Checked switch status item */}
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <label className="relative inline-flex items-center cursor-pointer select-none">
                        <input
                          type="checkbox"
                          className="sr-only peer"
                          checked={student.isPresent}
                          onChange={() => handleToggleAttendance(student.id)}
                        />
                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        <span
                          className={`ml-2 text-xs font-semibold ${
                            student.isPresent ? 'text-blue-600' : 'text-gray-400'
                          }`}
                        >
                          {student.isPresent ? 'Present' : 'Absent'}
                        </span>
                      </label>
                    </div>
                  </td>

                  {/* Editable text Grade input box */}
                  <td className="p-4">
                    <input
                      type="text"
                      className="w-12 h-8 text-center border border-gray-100 rounded-lg text-xs font-bold focus:outline-none focus:border-blue-500 text-blue-600 bg-slate-50"
                      value={student.grade}
                      onChange={(e) => handleGradeChange(student.id, e.target.value)}
                    />
                    <span className="text-[10px] text-gray-400 font-bold ml-2">{student.score}%</span>
                  </td>

                  {/* Compliance progress slider bar */}
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-24 bg-slate-100 h-2 rounded-full overflow-hidden shrink-0">
                        <div
                          className={`h-full ${student.score > 90 ? 'bg-blue-600' : student.score > 75 ? 'bg-blue-400' : 'bg-red-500'}`}
                          style={{ width: `${student.score}%` }}
                        ></div>
                      </div>
                      <TrendingUp className={`w-4 h-4 ${student.trend === 'up' ? 'text-green-500' : student.trend === 'down' ? 'text-red-500' : 'text-gray-300'}`} />
                    </div>
                  </td>

                  <td className="p-4 text-right">
                    <button className="text-gray-400 hover:text-slate-800 p-1.5 rounded-full transition-colors">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination system */}
        <div className="p-4 bg-slate-50 border-t border-gray-100 flex items-center justify-between text-xs font-bold shadow-inner">
          <button className="px-3 py-1.5 rounded-lg border border-gray-200 text-gray-400 bg-white" disabled>
            Previous
          </button>
          
          <div className="flex gap-1.5">
            <button className="w-7 h-7 flex items-center justify-center bg-blue-600 text-white rounded-lg text-xs font-semibold shadow-md shadow-blue-50">
              1
            </button>
            <button className="w-7 h-7 flex items-center justify-center hover:bg-white rounded-lg text-xs font-semibold text-gray-500">
              2
            </button>
            <button className="w-7 h-7 flex items-center justify-center hover:bg-white rounded-lg text-xs font-semibold text-gray-500">
              3
            </button>
          </div>

          <button className="px-3 py-1.5 rounded-lg border border-gray-200 text-gray-600 bg-white hover:bg-slate-50 shadow-sm">
            Next
          </button>
        </div>
      </section>
    </div>
  );
}
