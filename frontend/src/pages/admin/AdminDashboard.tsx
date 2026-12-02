import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FolderGit2, Terminal, Mail, Eye, Plus, ArrowUpRight,
  TrendingUp, Download, CheckCircle2, Clock, Sparkles, AlertCircle
} from 'lucide-react';
import { DashboardStats } from '../../types';
import { analyticsApi } from '../../services/api';

export const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const data = await analyticsApi.getDashboardStats();
        setStats(data);
      } catch (err) {
        console.error('Failed to load dashboard stats', err);
      } finally {
        setLoading(false);
      }
    };

    loadStats();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 bg-white/5 rounded-lg animate-pulse" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-32 rounded-2xl glass-panel animate-pulse bg-white/5" />
          ))}
        </div>
      </div>
    );
  }

  const statCards = [
    {
      title: 'Total Projects',
      value: stats?.total_projects || 0,
      sub: `${stats?.published_projects || 0} published • ${stats?.draft_projects || 0} drafts`,
      icon: <FolderGit2 className="w-5 h-5 text-emerald-400" />,
      link: '/admin/projects',
    },
    {
      title: 'Software Releases',
      value: stats?.total_software || 0,
      sub: `${stats?.total_downloads || 0} total downloads`,
      icon: <Terminal className="w-5 h-5 text-emerald-400" />,
      link: '/admin/software',
    },
    {
      title: 'Contact Messages',
      value: stats?.total_messages || 0,
      sub: `${stats?.unread_messages || 0} unread pending`,
      icon: <Mail className="w-5 h-5 text-emerald-400" />,
      link: '/admin/messages',
      badge: stats?.unread_messages ? `${stats.unread_messages} New` : undefined,
    },
    {
      title: 'Total Engagement / Views',
      value: stats?.total_views || 0,
      sub: 'Real recorded visitor metrics',
      icon: <Eye className="w-5 h-5 text-emerald-400" />,
      link: '/admin/projects',
    },
  ];

  return (
    <div className="space-y-10 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-mono text-emerald-400 mb-1">COMMAND CENTER</div>
          <h1 className="text-3xl font-black text-white font-mono tracking-tight">
            System Overview
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Real-time management for projects, software binaries, messages, and platform content.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="flex items-center gap-3">
          <Link
            to="/admin/projects/new"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-semibold text-dark-950 bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 shadow-glow-green transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Project</span>
          </Link>
          <Link
            to="/admin/software/new"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all"
          >
            <Terminal className="w-4 h-4" />
            <span>New Software</span>
          </Link>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card) => (
          <Link
            key={card.title}
            to={card.link}
            className="p-6 rounded-2xl glass-panel border border-white/5 hover:border-emerald-500/30 transition-all flex flex-col justify-between space-y-4 group"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-slate-400">{card.title}</span>
              <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 group-hover:scale-110 transition-transform">
                {card.icon}
              </div>
            </div>

            <div>
              <div className="text-3xl font-black text-white font-mono tracking-tight">
                {card.value}
              </div>
              <div className="flex items-center justify-between text-xs text-slate-400 mt-1">
                <span>{card.sub}</span>
                {card.badge && (
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-mono text-[10px] font-bold">
                    {card.badge}
                  </span>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Recent Activities & Quick Hub */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Recent Activities Feed */}
        <div className="lg:col-span-8 rounded-3xl glass-panel p-6 sm:p-8 border border-white/5 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white font-mono flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-400" />
              <span>Recent Activity Feed</span>
            </h2>
            <span className="text-xs font-mono text-slate-500">Live Logging</span>
          </div>

          {stats?.recent_activities && stats.recent_activities.length > 0 ? (
            <div className="space-y-3">
              {stats.recent_activities.map((act, index) => (
                <div
                  key={index}
                  className="p-4 rounded-xl bg-dark-900/60 border border-white/5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 flex-shrink-0">
                      {act.type === 'message' ? <Mail className="w-4 h-4" /> : <FolderGit2 className="w-4 h-4" />}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white font-mono">
                        {act.title}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        {act.subtitle}
                      </div>
                    </div>
                  </div>

                  <div className="text-right flex-shrink-0">
                    <div className="text-[11px] font-mono text-slate-500">
                      {new Date(act.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                    {act.unread && (
                      <span className="px-1.5 py-0.5 text-[9px] font-mono bg-emerald-500/20 text-emerald-300 rounded">
                        UNREAD
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 text-xs font-mono text-slate-500">
              No recent logged activities.
            </div>
          )}
        </div>

        {/* Quick Management Shortcuts */}
        <div className="lg:col-span-4 space-y-6">
          <div className="rounded-3xl glass-panel p-6 border border-white/5 space-y-4">
            <h3 className="text-sm font-bold text-white font-mono flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>Admin Shortcuts</span>
            </h3>

            <div className="space-y-2">
              <Link
                to="/admin/projects"
                className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-xs font-mono text-slate-300"
              >
                <span>Manage All Projects</span>
                <ArrowUpRight className="w-4 h-4 text-emerald-400" />
              </Link>
              <Link
                to="/admin/software"
                className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-xs font-mono text-slate-300"
              >
                <span>Publish Software Release</span>
                <ArrowUpRight className="w-4 h-4 text-emerald-400" />
              </Link>
              <Link
                to="/admin/messages"
                className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-xs font-mono text-slate-300"
              >
                <span>Read Visitor Messages</span>
                <ArrowUpRight className="w-4 h-4 text-emerald-400" />
              </Link>
              <Link
                to="/admin/settings"
                className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-xs font-mono text-slate-300"
              >
                <span>Edit Site Content & Skills</span>
                <ArrowUpRight className="w-4 h-4 text-emerald-400" />
              </Link>
            </div>
          </div>

          <div className="rounded-3xl glass-panel p-6 border border-emerald-500/20 space-y-3">
            <h3 className="text-xs font-bold text-emerald-400 font-mono uppercase tracking-wider">
              Original Content Setup
            </h3>
            <ul className="space-y-2 text-xs text-slate-300 leading-relaxed">
              <li>
                <span className="text-emerald-400 font-mono mr-1.5">1.</span>
                Open <Link to="/admin/settings" className="underline hover:text-white">Site Settings</Link> to upload your real profile photo, bio, email, WhatsApp &amp; social links.
              </li>
              <li>
                <span className="text-emerald-400 font-mono mr-1.5">2.</span>
                Open <Link to="/admin/projects" className="underline hover:text-white">Projects</Link> to delete sample demos and publish your own AI/web builds.
              </li>
              <li>
                <span className="text-emerald-400 font-mono mr-1.5">3.</span>
                Open <Link to="/admin/software" className="underline hover:text-white">Software Hub</Link> to upload real ZIP/EXE installers and release notes.
              </li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
};
