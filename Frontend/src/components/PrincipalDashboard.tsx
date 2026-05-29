/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  TrendingUp,
  TrendingDown,
  Mail,
  UserCheck,
  Award,
  Users,
  AlertTriangle,
  Sparkles,
  Calendar,
  Send,
  MoreVertical,
  ChevronRight,
  Info
} from 'lucide-react';
import { DepartmentAlert, EngagementAuditItem } from '../types';
import { DEPARTMENT_ALERTS, ENGAGEMENT_AUDIT_ITEMS } from '../data';

export default function PrincipalDashboard() {
  const [alerts, setAlerts] = useState<DepartmentAlert[]>(DEPARTMENT_ALERTS);
  const [audits, setAudits] = useState<EngagementAuditItem[]>(ENGAGEMENT_AUDIT_ITEMS);
  const [selectedTeacher, setSelectedTeacher] = useState<EngagementAuditItem | null>(null);
  const [emailText, setEmailText] = useState('');
  const [showNotification, setShowNotification] = useState<string | null>(null);

  const handleSendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTeacher) return;

    setShowNotification(`Audit Notification sent to ${selectedTeacher.name}!`);
    setEmailText('');
    setSelectedTeacher(null);
    setTimeout(() => setShowNotification(null), 3000);
  };

  return (
    <div className="space-y-6 relative text-left">
      {/* Toast alert */}
      {showNotification && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 border border-slate-800 text-white text-xs font-semibold px-4 py-3 rounded-xl shadow-lg flex items-center gap-2 animate-bounce">
          <Sparkles className="w-4 h-4 text-yellow-400" />
          <span>{showNotification}</span>
        </div>
      )}

      {/* Admin Title Row */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-bold text-xl text-slate-900 tracking-tight">Principal Dashboard</h1>
          <p className="text-xs text-gray-400">Welcome back. Here is the current school health overview for September 2024.</p>
        </div>
        
        <div className="flex items-center gap-2 shrink-0">
          <span className="bg-white px-3 py-1.5 rounded-full border border-gray-100 text-[10px] font-bold text-gray-500 flex items-center gap-1">
            <Calendar className="w-3 h-3 text-slate-400" />
            Sept 12, 2024
          </span>
          <button className="bg-white hover:bg-slate-50 px-3 py-1.5 rounded-full border border-gray-100 text-[10px] font-bold text-slate-700 shadow-sm transition-colors">
            Export Report
          </button>
        </div>
      </section>

      {/* KPI Tiles row widgets */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Attendance Index Card */}
        <div className="bg-white border border-gray-100 p-6 rounded-2xl flex flex-col gap-2 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="p-2 bg-blue-50 text-blue-600 rounded-lg">
              <UserCheck className="w-5 h-5" />
            </span>
            <span className="text-green-600 text-xs font-bold flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" /> +1.2%
            </span>
          </div>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Avg. Attendance</p>
          <p className="text-2xl font-bold text-slate-900 leading-none">94%</p>
          <div className="w-full h-1 bg-slate-100 rounded-full mt-2 overflow-hidden">
            <div className="h-full bg-blue-600" style={{ width: '94%' }}></div>
          </div>
        </div>

        {/* Avg Grade indicator */}
        <div className="bg-white border border-gray-100 p-6 rounded-2xl flex flex-col gap-2 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="p-2 bg-yellow-50 text-yellow-600 rounded-lg">
              <Award className="w-5 h-5" />
            </span>
            <span className="text-gray-400 text-[10px] font-bold">Stable vs LY</span>
          </div>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Avg. Grade</p>
          <p className="text-2xl font-bold text-slate-900 leading-none">B+</p>
          <div className="w-full h-1 bg-slate-100 rounded-full mt-2 overflow-hidden">
            <div className="h-full bg-yellow-500" style={{ width: '82%' }}></div>
          </div>
        </div>

        {/* Teacher Engagement Tracker */}
        <div className="bg-white border border-gray-100 p-6 rounded-2xl flex flex-col gap-2 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="p-2 bg-blue-50 text-blue-600 rounded-lg">
              <Users className="w-5 h-5" />
            </span>
            <span className="text-red-500 text-xs font-bold flex items-center gap-1">
              <TrendingDown className="w-3.5 h-3.5" /> -2.4%
            </span>
          </div>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Teacher Engagement</p>
          <p className="text-2xl font-bold text-slate-900 leading-none">88%</p>
          <div className="w-full h-1 bg-slate-100 rounded-full mt-2 overflow-hidden">
            <div className="h-full bg-blue-600" style={{ width: '88%' }}></div>
          </div>
        </div>
      </section>

      {/* Compliance / At-Risk Departments chart indicator */}
      <section className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
        <div className="border-b border-gray-50 pb-4 mb-6 flex justify-between items-center">
          <div>
            <h2 className="font-bold text-sm text-slate-900 leading-none">At-Risk Departments</h2>
            <p className="text-xs text-gray-400 mt-1">Performance ranking based on assessment completion and average grades.</p>
          </div>
          <button className="text-gray-400 p-1.5 hover:bg-slate-50 rounded-lg">
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Mapped custom styled compliance bar chart */}
          <div className="space-y-4">
            {alerts.map((dept) => {
              const getStatusColor = (st: string) => {
                if (st.includes('1')) return 'bg-red-500 text-red-600 border-red-200';
                if (st.includes('2')) return 'bg-yellow-500 text-yellow-600 border-yellow-200';
                return 'bg-blue-600 text-slate-500 border-gray-100';
              };

              const prColor = getStatusColor(dept.status);

              return (
                <div key={dept.name} className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-slate-800">{dept.name}</span>
                    <span
                      className={`text-[9.5px] font-extrabold uppercase px-1.5 py-0.5 rounded border ${
                        dept.status.includes('1')
                          ? 'bg-red-50 border-red-100 text-red-600'
                          : dept.status.includes('2')
                          ? 'bg-yellow-50 border-yellow-100 text-yellow-600'
                          : 'bg-slate-50 border-slate-100 text-slate-500'
                      }`}
                    >
                      {dept.status}
                    </span>
                  </div>

                  <div className="w-full h-8 bg-slate-50 border border-gray-100 rounded-xl flex items-center px-1">
                    <div
                      className={`h-5 rounded-lg transition-all duration-1000 ${
                        dept.status.includes('1')
                          ? 'bg-red-500'
                          : dept.status.includes('2')
                          ? 'bg-yellow-500'
                          : 'bg-blue-600'
                      }`}
                      style={{ width: `${dept.compliance}%` }}
                    ></div>
                    <span className="ml-3 text-[10px] font-bold text-slate-900 shrink-0">
                      {dept.compliance}% Compliance
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* AI Insight Card container */}
          <div className="bg-[#eff6ff] border border-blue-100 rounded-2xl p-6 flex flex-col justify-between">
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-blue-800 flex items-center gap-1.5 uppercase tracking-wide">
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span>AI Department Analytics</span>
              </h3>
              <p className="text-xs text-blue-900 leading-relaxed font-sans">
                English Literature shows a <strong className="text-red-600">15% drop</strong> in syllabus updates this week. Recommend scheduling an immediate progress alignment review with Department Head <span className="font-semibold text-slate-900">Sarah Jenkins</span>.
              </p>
            </div>
            
            <button className="mt-4 w-full bg-blue-600 text-white hover:bg-blue-700 text-xs font-semibold py-2.5 rounded-xl shadow-sm transition-colors flex items-center justify-center gap-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Generate Department Report</span>
            </button>
          </div>
        </div>
      </section>

      {/* Grid for engagement audits and school health indices */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Engagement Audit List */}
        <div className="lg:col-span-7 bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
          <div className="p-6 border-b border-gray-50">
            <h2 className="font-bold text-sm text-slate-900">Engagement Audit</h2>
            <p className="text-xs text-gray-400 mt-1">Teachers with outstanding curricular and administrative actions outstanding.</p>
          </div>

          <div className="divide-y divide-gray-50 flex-1">
            {audits.map((item) => (
              <div
                key={item.id}
                className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors duration-150"
              >
                <div className="flex items-center gap-4">
                  <img
                    alt={item.name}
                    src={item.avatar}
                    className="w-10 h-10 rounded-full border border-gray-200 object-cover"
                  />
                  <div>
                    <p className="font-bold text-xs text-slate-900 leading-none">{item.name}</p>
                    <p className="text-[10px] text-gray-400 mt-1">{item.subject}</p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="text-right hidden sm:block">
                    <p className="text-[10px] font-bold text-red-500 uppercase tracking-wider">{item.issue}</p>
                    <p className="text-[9px] text-gray-400 mt-0.5">Last active: {item.lastActivity}</p>
                  </div>

                  <button
                    onClick={() => setSelectedTeacher(item)}
                    className="p-2 bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white rounded-lg transition-all"
                    title={`Send notification to ${item.name}`}
                  >
                    <Mail className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-gray-50 text-center">
            <button className="text-xs font-bold text-blue-600 hover:underline">
              View All 12 Flagged Records
            </button>
          </div>
        </div>

        {/* Health Indices / Complex score metrics bento block */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="bg-gradient-to-br from-blue-700 to-blue-900 text-white p-6 rounded-2xl flex flex-col justify-between h-64 relative overflow-hidden group shadow-md shadow-blue-50">
            <div className="space-y-1 z-10 relative">
              <h3 className="font-bold text-sm opacity-90">School Health Score</h3>
              <p className="text-xs opacity-75">Composite performance indicators across all departments.</p>
              
              <div className="pt-4 flex items-baseline">
                <span className="text-5xl font-extrabold tracking-tight">91.4</span>
                <span className="text-sm opacity-85 ml-1">/100</span>
              </div>
            </div>

            <div className="z-10 relative">
              <div className="flex justify-between items-end border-t border-white/10 pt-4 mb-4 text-left">
                <div>
                  <span className="text-[10px] opacity-75 block font-bold uppercase tracking-wider">Safety Index</span>
                  <span className="text-lg font-bold">A+</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] opacity-75 block font-bold uppercase tracking-wider">Efficiency</span>
                  <span className="text-lg font-bold">86%</span>
                </div>
              </div>

              <button className="w-full bg-white text-blue-900 hover:bg-slate-50 transition-all font-bold text-xs py-2.5 rounded-xl shadow-md">
                Deep Dive Analytics
              </button>
            </div>

            {/* Glowing abstract circles and shadows */}
            <div className="absolute right-0 bottom-0 w-36 h-36 bg-blue-400 opacity-20 rounded-full blur-3xl group-hover:scale-125 transition-all duration-1000"></div>
          </div>

          {/* Upcoming milestones tracker */}
          <div className="bg-[#f0f3ff] border border-blue-100 rounded-2xl p-5">
            <h4 className="text-[10px] font-bold text-blue-800 uppercase tracking-widest mb-4">
              Upcoming Milestones
            </h4>
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-blue-600 mt-1 shrink-0"></div>
                <div>
                  <p className="text-xs font-bold text-slate-800">Mid-term Audit Preparation</p>
                  <p className="text-[10px] text-gray-400 mt-0.5">Starts in 4 days</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-yellow-500 mt-1 shrink-0"></div>
                <div>
                  <p className="text-xs font-bold text-slate-800">Teacher Accreditation Review</p>
                  <p className="text-[10px] text-gray-400 mt-0.5">September 28, 2024</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Audit Notification email drawer */}
      {selectedTeacher && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white border border-gray-100 p-6 rounded-2xl max-w-sm w-full shadow-2xl text-left animate-in fade-in zoom-in-95 duration-150">
            <h3 className="font-bold text-sm text-slate-900 flex items-center gap-1.5 mb-1.5">
              <Send className="w-4 h-4 text-blue-600" />
              <span>Contact {selectedTeacher.name}</span>
            </h3>
            <p className="text-xs text-gray-400">
              Draft an official prompt for audit review regarding the issue: <span className="font-semibold text-red-500 uppercase">{selectedTeacher.issue}</span>.
            </p>

            <form onSubmit={handleSendEmail} className="mt-4 space-y-4">
              <div>
                <label className="text-[10px] font-bold uppercase text-gray-400 block mb-1">Message Detail</label>
                <textarea
                  rows={4}
                  placeholder={`Dear ${selectedTeacher.name}, regarding your curriculum profile and active syllabus update alerts...`}
                  value={emailText}
                  onChange={(e) => setEmailText(e.target.value)}
                  className="w-full text-xs p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  required
                ></textarea>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedTeacher(null)}
                  className="flex-1 border border-gray-200 text-gray-500 text-xs font-semibold py-2 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold py-2 rounded-lg shadow-sm flex items-center justify-center gap-1"
                >
                  <Send className="w-3 h-3" />
                  <span>Send Notice</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
