import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus, Terminal, Trash2, Edit3, Download, ExternalLink,
  ArrowDownToLine, CheckCircle2, Monitor
} from 'lucide-react';
import { Software } from '../../types';
import { softwareApi } from '../../services/api';

export const AdminSoftware: React.FC = () => {
  const [softwareList, setSoftwareList] = useState<Software[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    try {
      const list = await softwareApi.getSoftwareList(true);
      setSoftwareList(list);
    } catch (err) {
      console.error('Failed to load software list', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (id: number, name: string) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"?`)) return;
    try {
      await softwareApi.deleteSoftware(id);
      setSoftwareList((prev) => prev.filter((s) => s.id !== id));
    } catch (err) {
      alert('Failed to delete software');
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-mono text-emerald-400 mb-1">SOFTWARE HUB</div>
          <h1 className="text-2xl sm:text-3xl font-black text-white font-mono">
            Software & Downloadable Releases
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            Manage desktop installers, version changelogs, and binary distribution packages.
          </p>
        </div>

        <Link
          to="/admin/software/new"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-semibold text-dark-950 bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 shadow-glow-green transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>New Software Package</span>
        </Link>
      </div>

      {/* Software Table */}
      <div className="rounded-2xl glass-panel border border-white/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 bg-dark-900/80 text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                <th className="p-4">Package</th>
                <th className="p-4">Category</th>
                <th className="p-4">Latest Version</th>
                <th className="p-4">OS Target</th>
                <th className="p-4 text-center">Downloads</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-xs font-mono">
              {loading ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-500">
                    Loading software catalogue...
                  </td>
                </tr>
              ) : softwareList.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-500">
                    No software packages published yet. Click "New Software Package" to add one.
                  </td>
                </tr>
              ) : (
                softwareList.map((soft) => (
                  <tr key={soft.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 flex-shrink-0">
                          <Terminal className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-bold text-white">{soft.name}</div>
                          <div className="text-[11px] text-slate-500 max-w-xs truncate">
                            {soft.short_description}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="p-4 text-slate-300">{soft.category}</td>

                    <td className="p-4">
                      {soft.latest_release ? (
                        <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          {soft.latest_release.version}
                        </span>
                      ) : (
                        <span className="text-slate-500">No releases</span>
                      )}
                    </td>

                    <td className="p-4 text-slate-400 max-w-xs truncate">
                      {soft.os_compatibility}
                    </td>

                    <td className="p-4 text-center text-emerald-400 font-bold">
                      {soft.total_downloads}
                    </td>

                    <td className="p-4 text-right space-x-1">
                      <Link
                        to={`/admin/software/edit/${soft.id}`}
                        className="p-1.5 inline-block text-slate-400 hover:text-emerald-400"
                        title="Edit Software & Releases"
                      >
                        <Edit3 className="w-4 h-4" />
                      </Link>
                      <button
                        onClick={() => handleDelete(soft.id, soft.name)}
                        className="p-1.5 inline-block text-slate-400 hover:text-rose-400"
                        title="Delete Package"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
