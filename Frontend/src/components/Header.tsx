/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Search, Bell, Grid, HelpCircle, ChevronDown, Sparkles } from 'lucide-react';
import { LMSUserRole } from '../types';

interface HeaderProps {
  currentRole: LMSUserRole;
  onRoleChange: (role: LMSUserRole) => void;
  title?: string;
  subtitle?: string;
}

export default function Header({ currentRole, onRoleChange, title, subtitle }: HeaderProps) {
  const roles: { value: LMSUserRole; label: string }[] = [
    { value: 'student', label: 'Student Portal' },
    { value: 'assessment', label: 'Adaptive Quiz' },
    { value: 'teacher', label: 'Teacher Portal' },
    { value: 'principal', label: 'Principal Dashboard' },
    { value: 'parent', label: 'Parent Portal' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full h-16 bg-white border-b border-gray-100 flex items-center justify-between px-6 shadow-sm">
      <div className="flex items-center gap-6 flex-1">
        <div className="flex items-center gap-2 mr-4">
          <span className="font-bold text-xl text-blue-600 tracking-tight font-sans">EduFlow</span>
          <span className="px-1.5 py-0.5 bg-blue-50 text-blue-600 text-xs font-semibold rounded uppercase tracking-wider">LMS</span>
        </div>

        {/* Global Interactive Role Switcher */}
        <div className="hidden lg:flex items-center space-x-1 bg-gray-50 border border-gray-200 p-1 rounded-lg">
          {roles.map((r) => (
            <button
              key={r.value}
              onClick={() => onRoleChange(r.value)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-150 ${
                currentRole === r.value
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>

        {/* Dropdown Role Switcher for smaller screens */}
        <div className="relative group lg:hidden">
          <button className="flex items-center gap-2 bg-gray-50 border border-gray-200 px-3 py-1.5 rounded-lg text-xs font-semibold text-gray-700">
            <span>Role: {roles.find((r) => r.value === currentRole)?.label}</span>
            <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
          </button>
          <div className="absolute left-0 mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 pointer-events-none group-focus-within:opacity-100 group-focus-within:pointer-events-auto transition-opacity duration-150 z-50">
            {roles.map((r) => (
              <button
                key={r.value}
                onClick={() => onRoleChange(r.value)}
                className={`w-full text-left px-4 py-2.5 text-xs font-medium transition-colors hover:bg-gray-50 ${
                  currentRole === r.value ? 'bg-blue-50 text-blue-600 font-bold' : 'text-gray-600'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Dynamic Context Notification Banner or Help */}
        {currentRole === 'assessment' && (
          <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded bg-blue-50 border border-blue-100">
            <Sparkles className="w-3.5 h-3.5 text-blue-600 animate-pulse" />
            <span className="text-[11px] text-blue-700 font-semibold uppercase tracking-wider">AI Assessment Mode</span>
          </div>
        )}

        <button className="p-2 text-gray-400 hover:bg-gray-50 rounded-full transition-colors relative">
          <Bell className="w-5 h-5 text-gray-500" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        <button className="p-2 text-gray-400 hover:bg-gray-50 rounded-full transition-colors">
          <Grid className="w-5 h-5 text-gray-500" />
        </button>

        <button className="p-2 text-gray-400 hover:bg-gray-50 rounded-full transition-colors">
          <HelpCircle className="w-5 h-5 text-gray-500" />
        </button>

        <div className="h-6 w-px bg-gray-200"></div>

        {/* Custom Persona Headshot depending on portal */}
        <div className="flex items-center gap-2.5 cursor-pointer">
          <img
            src={
              currentRole === 'parent'
                ? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120' // Parent
                : currentRole === 'teacher'
                ? 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=120' // Teacher Portrait
                : currentRole === 'principal'
                ? 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=120' // Admin
                : 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=120' // Student / User
            }
            alt="Profile Avatar"
            className="w-8 h-8 rounded-full border border-gray-200 object-cover"
          />
          <div className="hidden md:flex flex-col text-left">
            <span className="text-xs font-semibold text-gray-800">
              {currentRole === 'parent'
                ? 'David Miller'
                : currentRole === 'teacher'
                ? 'Mrs. Gable'
                : currentRole === 'principal'
                ? 'Principal Andrews'
                : 'Alex Miller'}
            </span>
            <span className="text-[10px] text-gray-400 font-sans leading-none">
              {currentRole === 'parent'
                ? 'Parent'
                : currentRole === 'teacher'
                ? 'Educator'
                : currentRole === 'principal'
                ? 'Administrator'
                : 'Student'}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
