import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search, X, ArrowRight, Home, FolderGit2, Terminal,
  User, Mail, Shield, Moon, Sun
} from 'lucide-react';
import { Project } from '../types';
import { projectsApi } from '../services/api';
import { useTheme } from '../context/ThemeContext';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ open, onClose }) => {
  const [query, setQuery] = useState('');
  const [projects, setProjects] = useState<Project[]>([]);
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    if (open && projects.length === 0) {
      projectsApi
        .getProjects({ per_page: 20 })
        .then((res) => setProjects(res.items || []))
        .catch(() => {});
    }
  }, [open, projects.length]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const pages = [
    { label: 'Home', subtitle: 'Overview & Build Desk', path: '/', icon: <Home className="w-4 h-4" /> },
    { label: 'Projects Archive', subtitle: 'Explore AI, ML & Web builds', path: '/projects', icon: <FolderGit2 className="w-4 h-4" /> },
    { label: 'Software Hub', subtitle: 'Download standalone apps & utilities', path: '/software', icon: <Terminal className="w-4 h-4" /> },
    { label: 'About Shams', subtitle: 'Education, journey & skills', path: '/about', icon: <User className="w-4 h-4" /> },
    { label: 'Contact & Hire', subtitle: 'Send a direct message', path: '/contact', icon: <Mail className="w-4 h-4" /> },
    { label: 'Admin Portal', subtitle: 'Manage projects, software & settings', path: '/admin', icon: <Shield className="w-4 h-4" /> },
  ];

  const q = query.trim().toLowerCase();
  const filteredPages = pages.filter(
    (p) => !q || p.label.toLowerCase().includes(q) || p.subtitle.toLowerCase().includes(q)
  );
  const filteredProjects = projects.filter(
    (proj) =>
      !q ||
      proj.title.toLowerCase().includes(q) ||
      proj.tech_stack.toLowerCase().includes(q) ||
      proj.summary.toLowerCase().includes(q)
  );

  const go = (path: string) => {
    navigate(path);
    setQuery('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[70] bg-slate-950/45 backdrop-blur-sm flex items-start justify-center pt-20 px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl editorial-card overflow-hidden animate-hero-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-900/[0.08] dark:border-white/[0.08]">
          <Search className="w-4 h-4 text-slate-400 flex-shrink-0" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to page, project, or action..."
            className="flex-1 bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white"
            aria-label="Close quick jump"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-96 overflow-y-auto p-3 space-y-4">
          {filteredPages.length > 0 && (
            <div className="space-y-1">
              <div className="px-2.5 text-[10px] font-mono uppercase tracking-[0.16em] text-slate-400">
                Navigation
              </div>
              {filteredPages.map((p) => (
                <button
                  key={p.path}
                  type="button"
                  onClick={() => go(p.path)}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left hover:bg-slate-100/80 dark:hover:bg-white/5 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[#0D7A68] dark:text-emerald-400">{p.icon}</span>
                    <div>
                      <div className="text-sm font-medium text-slate-900 dark:text-white">
                        {p.label}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">{p.subtitle}</div>
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          )}

          {filteredProjects.length > 0 && (
            <div className="space-y-1">
              <div className="px-2.5 text-[10px] font-mono uppercase tracking-[0.16em] text-slate-400">
                Projects
              </div>
              {filteredProjects.slice(0, 5).map((proj) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => go(`/projects/${proj.slug}`)}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left hover:bg-slate-100/80 dark:hover:bg-white/5 transition-colors group"
                >
                  <div className="min-w-0 pr-3">
                    <div className="text-sm font-medium text-slate-900 dark:text-white truncate">
                      {proj.title}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 truncate font-mono">
                      {proj.tech_stack}
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                </button>
              ))}
            </div>
          )}

          {/* Quick Action: Toggle Theme */}
          <div className="space-y-1 pt-2 border-t border-slate-900/[0.06] dark:border-white/[0.06]">
            <button
              type="button"
              onClick={() => {
                toggleTheme();
                onClose();
              }}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left hover:bg-slate-100/80 dark:hover:bg-white/5 transition-colors"
            >
              <div className="flex items-center gap-3">
                {theme === 'light' ? (
                  <Moon className="w-4 h-4 text-[#0D7A68]" />
                ) : (
                  <Sun className="w-4 h-4 text-amber-400" />
                )}
                <span className="text-sm font-medium text-slate-900 dark:text-white">
                  Switch to {theme === 'light' ? 'Dark Studio' : 'Editorial Light'} Theme
                </span>
              </div>
              <span className="text-[11px] font-mono text-slate-400">Theme</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
