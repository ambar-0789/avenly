import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Award, Settings, LogOut, ArrowLeft, Gamepad2, BookOpen } from 'lucide-react';
import BlobMini from '../BlobMini';

export const Sidebar = ({ role = 'student' }) => {
  const navigate = useNavigate();
  
  const studentLinks = [
    { to: '/student/dashboard', label: 'My Dashboard', icon: LayoutDashboard },
    { to: '/student/subjects', label: 'My Lessons', icon: BookOpen },
    { to: '/games/star-quest', label: 'Star Quest', icon: Gamepad2 },
    { to: '/profile/student', label: 'My Profile', icon: Settings },
  ];

  const teacherLinks = [
    { to: '/teacher/dashboard', label: 'Overview', icon: LayoutDashboard },
    { to: '/profile/teacher', label: 'Class Settings', icon: Settings },
  ];

  const guardianLinks = [
    { to: '/guardian/dashboard', label: 'Child Progress', icon: LayoutDashboard },
    { to: '/profile/guardian', label: 'Oversight Profile', icon: Settings },
  ];

  const links = role === 'student' 
    ? studentLinks 
    : role === 'teacher' 
      ? teacherLinks 
      : guardianLinks;

  const handleLogout = () => {
    sessionStorage.clear();
    navigate('/');
  };

  return (
    <aside className="w-64 bg-white dark:bg-zinc-950 border-r border-calm-border/20 flex flex-col h-[calc(100vh-80px)] sticky top-[80px]">
<div className="flex flex-col flex-1 py-6 px-4 gap-2">
          {links.map((link) => {
          const Icon = link.icon;
          return (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3.5 rounded-2xl font-bold text-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-calm-primary
                ${isActive 
                  ? 'bg-calm-primary-light text-calm-primary' 
                  : 'text-calm-muted hover:bg-gray-50 hover:text-calm-text'
                }`
              }
            >
              <Icon size={18} strokeWidth={2.2} />
              <span>{link.label}</span>
            </NavLink>
          );
        })}
      </div>

      <div className="p-4 border-t border-gray-100 dark:border-zinc-800">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-4 py-3.5 rounded-2xl font-bold text-sm text-red-500 hover:bg-red-50 hover:text-red-600 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
        >
          <LogOut size={18} />
          <span>Exit Workspace</span>
        </button>
      </div>
    </aside>
  );
};
