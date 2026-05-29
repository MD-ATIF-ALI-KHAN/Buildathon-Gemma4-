/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import StudentDashboard from './components/StudentDashboard';
import StudentAssessment from './components/StudentAssessment';
import TeacherPortal from './components/TeacherPortal';
import PrincipalDashboard from './components/PrincipalDashboard';
import ParentPortal from './components/ParentPortal';
import { LMSUserRole } from './types';
import { INITIAL_COURSES, INITIAL_TASKS } from './data';
import { Sparkles, Clipboard, Award, ShieldAlert, GraduationCap, ArrowRight } from 'lucide-react';

export default function App() {
  const [currentRole, setCurrentRole] = useState<LMSUserRole>('student');
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [showDemoResetNotification, setShowDemoResetNotification] = useState(false);

  // Switch role callback
  const handleRoleChange = (role: LMSUserRole) => {
    setCurrentRole(role);
    // Reset active tab for context changes when suitable
    if (role === 'assessment') {
      setActiveTab('assessment');
    } else {
      setActiveTab('dashboard');
    }
  };

  const handleCreateModule = () => {
    setShowDemoResetNotification(true);
    setTimeout(() => {
      setShowDemoResetNotification(false);
    }, 4000);
  };

  // Render contextual content pane depending on role and tabs
  const renderContent = () => {
    // If user is in settings tab, render a sleek uniform layout config
    if (activeTab === 'settings') {
      return (
        <div className="bg-white border border-gray-100 p-8 rounded-2xl text-left max-w-2xl space-y-6 shadow-sm">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-blue-600 animate-pulse" />
            <h2 className="font-bold text-base text-slate-800 uppercase tracking-wider">EduFlow Configuration Terminal</h2>
          </div>
          <p className="text-xs text-gray-400 mt-2">
            Fine-tune LMS endpoints, notification alerts, and student profile metadata.
          </p>

          <div className="mt-6 space-y-4 text-xs font-semibold text-gray-600">
            <div className="flex items-center justify-between p-3.5 bg-slate-50 rounded-xl border border-gray-100">
              <div>
                <p className="text-slate-800 font-bold">Mock System Data</p>
                <p className="text-[10px] text-gray-400 font-medium">Re-initialize default students, grades, and records.</p>
              </div>
              <button
                onClick={() => {
                  window.location.reload();
                }}
                className="bg-blue-600 text-white font-bold px-3.5 py-1.5 rounded-lg hover:bg-blue-700 shadow-sm"
              >
                Reset Database
              </button>
            </div>

            <div className="flex items-center justify-between p-3.5 bg-slate-50 rounded-xl border border-gray-100">
              <div>
                <p className="text-slate-800 font-bold">Email Integration Relay</p>
                <p className="text-[10px] text-gray-400 font-medium">Mock notifications are dispatched using virtual streams.</p>
              </div>
              <span className="text-[10.5px] font-extrabold uppercase bg-green-50 border border-green-100 text-green-600 px-2 py-0.5 rounded">
                Active Relay
              </span>
            </div>
          </div>
        </div>
      );
    }

    // Default main roles views switching
    switch (currentRole) {
      case 'student':
        return (
          <StudentDashboard
            initialCourses={INITIAL_COURSES}
            initialTasks={INITIAL_TASKS}
          />
        );
      case 'assessment':
        return (
          <StudentAssessment
            onBackToDashboard={() => handleRoleChange('student')}
          />
        );
      case 'teacher':
        return <TeacherPortal />;
      case 'principal':
        return <PrincipalDashboard />;
      case 'parent':
        return <ParentPortal />;
      default:
        return (
          <div className="text-center py-20 text-gray-400 font-medium bg-white rounded-2xl border border-gray-100 shadow-sm">
            Portal tab is under construction.
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col font-sans">
      {/* Shared Header Row layout */}
      {currentRole !== 'assessment' && (
        <Header currentRole={currentRole} onRoleChange={handleRoleChange} />
      )}

      <div className="flex-grow flex">
        {/* Shared Left Sidebar navigation (Only if not in full-screen quiz mode) */}
        {currentRole !== 'assessment' && (
          <Sidebar
            currentRole={currentRole}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            onRoleChange={handleRoleChange}
            onCreateModule={handleCreateModule}
          />
        )}

        {/* Primary Page Canvas Content wrapper */}
        <main
          className={`flex-grow p-6 md:p-8 overflow-y-auto ${
            currentRole === 'assessment' ? 'max-w-full' : 'max-w-7xl mx-auto w-full pb-24 md:pb-8'
          }`}
        >
          {/* Active view insertion slot */}
          {renderContent()}
        </main>
      </div>

      {/* Shared custom creation feedback toast demo warning */}
      {showDemoResetNotification && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white text-xs font-semibold px-4 py-3 border border-slate-800 rounded-xl shadow-2xl flex items-center gap-2 animate-bounce">
          <Sparkles className="w-4 h-4 text-yellow-400" />
          <span>LMS module created! Database updated with new course syllabus credentials.</span>
        </div>
      )}
    </div>
  );
}
