import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, FolderGit2, Terminal, Mail, Settings,
  LogOut, Globe, Cpu, ArrowUpRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const AdminLayout: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { admin, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard className="w-4 h-4" />, exact: true },
    { name: 'Projects', path: '/admin/projects', icon: <FolderGit2 className="w-4 h-4" /> },
    { name: 'Software Hub', path: '/admin/software', icon: <Terminal className="w-4 h-4" /> },
    { name: 'Messages', path: '/admin/messages', icon: <Mail className="w-4 h-4" /> },
    { name: 'Site Settings', path: '/admin/settings', icon: <Settings className="w-4 h-4" /> },
  ];

  const isActive = (item: typeof navItems[0]) => {
    if (item.exact) {
      return location.pathname === item.path;
    }
    return location.pathname.startsWith(item.path);
  };

  return (
    <div className="min-h-screen bg-dark-950 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-dark-900 border-r border-white/5 flex flex-col justify-between flex-shrink-0">
        <div>
          {/* Brand */}
          <div className="p-6 border-b border-white/5">
            <Link to="/admin" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-rose-500 via-fuchsia-600 to-amber-500 flex items-center justify-center shadow-sm">
                <span className="text-white font-display font-extrabold text-base tracking-tight">
                  S.
                </span>
              </div>
              <div>
                <div className="font-display font-bold text-white text-sm tracking-tight">
                  Shams Khan<span className="text-emerald-400">.</span>
                </div>
                <div className="text-[10px] font-mono text-emerald-400">
                  ADMIN CONSOLE
                </div>
              </div>
            </Link>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-mono transition-all ${
                  isActive(item)
                    ? 'bg-emerald-500/15 text-emerald-300 font-semibold border border-emerald-500/30 shadow-glow-green-sm'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.icon}
                <span>{item.name}</span>
              </Link>
            ))}
          </nav>
        </div>

        {/* Footer / Account / Logout */}
        <div className="p-4 border-t border-white/5 space-y-3">
          <Link
            to="/"
            target="_blank"
            className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-mono text-slate-400 hover:text-emerald-400 hover:bg-white/5 transition-colors"
          >
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4" />
              <span>Live Website</span>
            </div>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>

          <div className="p-3 rounded-xl bg-dark-950/80 border border-white/5 flex items-center justify-between">
            <div className="truncate mr-2">
              <div className="text-xs font-bold text-white font-mono truncate">
                {admin?.full_name || 'Shams Khan'}
              </div>
              <div className="text-[10px] text-slate-400 truncate">
                {admin?.email}
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Pane */}
      <main className="flex-1 overflow-y-auto min-h-screen bg-dark-950 p-6 sm:p-10">
        <Outlet />
      </main>
    </div>
  );
};
