import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.tsx';
import { 
  LayoutDashboard, 
  Calendar, 
  FileText, 
  Bell, 
  Users, 
  Settings,
  ChevronRight
} from 'lucide-react';

const Sidebar: React.FC = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';

  const menuItems = isAdmin ? [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Events Management', path: '/dashboard/events', icon: Calendar },
    { name: 'Student Applications', path: '/dashboard/applications', icon: FileText },
    { name: 'Announcements', path: '/dashboard/announcements', icon: Bell },
    { name: 'System Settings', path: '/dashboard/users', icon: Users },
  ] : [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Browse Events', path: '/dashboard/browse', icon: Calendar },
    { name: 'My Applications', path: '/dashboard/my-apps', icon: FileText },
    { name: 'Updates', path: '/dashboard/updates', icon: Bell },
  ];

  return (
    <aside className="w-[240px] bg-white border-r border-border-subtle min-h-[calc(100vh-4rem)] p-6 space-y-8 hidden md:flex flex-col">
      <nav className="flex-grow space-y-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/dashboard'}
            className={({ isActive }) => `
              flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-[0.9rem] transition-all
              ${isActive 
                ? 'bg-primary-light text-primary' 
                : 'text-text-muted hover:bg-slate-50'}
            `}
          >
            <item.icon size={18} />
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="pt-6 border-t border-border-subtle flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden flex items-center justify-center font-bold text-slate-500">
          {user?.name.charAt(0)}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-[0.85rem] font-bold text-text-main truncate">{user?.name}</h4>
          <p className="text-[0.75rem] text-text-muted capitalize">{user?.role} Access</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
