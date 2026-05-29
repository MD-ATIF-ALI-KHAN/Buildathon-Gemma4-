/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  LayoutDashboard,
  BookOpen,
  Users,
  BarChart3,
  Calendar,
  FolderOpen,
  Settings,
  LogOut,
  GraduationCap,
  Plus
} from 'lucide-react';
import { LMSUserRole } from '../types';

interface SidebarProps {
  currentRole: LMSUserRole;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onRoleChange: (role: LMSUserRole) => void;
  onCreateModule?: () => void;
}

export default function Sidebar({
  currentRole,
  activeTab,
  setActiveTab,
  onRoleChange,
  onCreateModule
}: SidebarProps) {
  // Navigation elements
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'curriculum', label: 'Curriculum', icon: BookOpen },
    { id: 'students', label: 'Students', icon: Users },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'attendance', label: 'Attendance', icon: Calendar },
    { id: 'resources', label: 'Resources', icon: FolderOpen }
  ];

  const getPortalLabel = () => {
    switch (currentRole) {
      case 'principal':
        return { title: 'K-12 Academy', subtitle: 'Administrator Portal' };
      case 'teacher':
        return { title: 'K-12 Academy', subtitle: 'Teacher Portal' };
      case 'parent':
        return { title: 'K-12 Academy', subtitle: 'Parent Portal' };
      default:
        return { title: 'K-12 Academy', subtitle: 'Student Portal' };
    }
  };

  const portalInfo = getPortalLabel();

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col h-screen sticky left-0 top-0 w-64 bg-slate-50 border-r border-gray-200 p-4 shrink-0 justify-between select-none">
        <div className="flex flex-col gap-6">
          {/* Brand Info */}
          <div className="flex items-center gap-3 px-2 py-1 bg-white border border-gray-100 rounded-xl shadow-sm">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bold text-sm text-gray-800 font-sans tracking-tight">{portalInfo.title}</h1>
              <p className="text-[10px] text-gray-400 font-medium">{portalInfo.subtitle}</p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-left text-xs font-semibold tracking-wide transition-all ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-100'
                      : 'text-gray-500 hover:text-blue-600 hover:bg-white border border-transparent hover:border-gray-100'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-gray-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Create Module / Custom CTA contextually */}
          {(currentRole === 'teacher' || currentRole === 'principal') && (
            <button
              onClick={onCreateModule}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold py-3 px-4 rounded-xl shadow-md flex items-center justify-center gap-2 active:scale-95 transition-transform"
            >
              <Plus className="w-4 h-4" />
              <span>Create New Module</span>
            </button>
          )}
        </div>

        {/* Footer/System actions */}
        <div className="border-t border-gray-200 pt-4 flex flex-col gap-1">
          <button
            onClick={() => setActiveTab('settings')}
            className={`flex items-center gap-3 px-4 py-2 rounded-xl text-left text-xs font-semibold transition-colors ${
              activeTab === 'settings'
                ? 'bg-blue-600 text-white'
                : 'text-gray-500 hover:bg-white hover:text-blue-600'
            }`}
          >
            <Settings className="w-4 h-4 text-gray-400" />
            <span>Settings</span>
          </button>
          <button
            onClick={() => onRoleChange('student')}
            className="flex items-center gap-3 px-4 py-2 rounded-xl text-left text-xs font-semibold text-gray-500 hover:bg-red-50 hover:text-red-500 transition-colors"
          >
            <LogOut className="w-4 h-4 text-gray-400" />
            <span>Log Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Navigation (Only visible on mobile screen) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-gray-100 flex items-center justify-around z-50 shadow-lg px-2">
        {navItems.slice(0, 4).map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center flex-1 py-1 text-[10px] font-semibold transition-all ${
                isActive ? 'text-blue-600 font-bold' : 'text-gray-400'
              }`}
            >
              <Icon className="w-4 h-4 mb-0.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
        <button
          onClick={() => setActiveTab('settings')}
          className={`flex flex-col items-center justify-center flex-1 py-1 text-[10px] font-semibold transition-all ${
            activeTab === 'settings' ? 'text-blue-600 font-bold' : 'text-gray-400'
          }`}
        >
          <Settings className="w-4 h-4 mb-0.5" />
          <span>Config</span>
        </button>
      </nav>
    </>
  );
}
