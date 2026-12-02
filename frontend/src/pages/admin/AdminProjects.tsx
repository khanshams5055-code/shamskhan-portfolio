import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus, Search, Edit3, Trash2, ExternalLink, Star,
  Eye, CheckCircle2, XCircle, ArrowUpRight, FolderGit2
} from 'lucide-react';
import { Project, Category } from '../../types';
import { projectsApi, categoriesApi } from '../../services/api';

export const AdminProjects: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  const loadProjects = async () => {
    setLoading(true);
    try {
      const res = await projectsApi.getProjects({
        admin_view: true,
        search: search.trim() || undefined,
        category_slug: categoryFilter === 'all' ? undefined : categoryFilter,
        per_page: 50,
      });
      setProjects(res.items);
    } catch (err) {
      console.error('Failed to load projects', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const loadCats = async () => {
      try {
        const cats = await categoriesApi.getCategories();
        setCategories(cats);
      } catch (err) {
        console.error('Failed to load categories', err);
      }
    };
    loadCats();
  }, []);

  useEffect(() => {
    loadProjects();
  }, [categoryFilter, search]);

  const handleDelete = async (id: number, title: string) => {
    if (!window.confirm(`Are you sure you want to permanently delete "${title}"?`)) {
      return;
    }
    try {
      await projectsApi.deleteProject(id);
      setProjects((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      alert('Failed to delete project');
    }
  };

  const toggleFeatured = async (project: Project) => {
    try {
      const updated = await projectsApi.updateProject(project.id, {
        is_featured: !project.is_featured,
      });
      setProjects((prev) => prev.map((p) => (p.id === project.id ? updated : p)));
    } catch (err) {
      alert('Failed to toggle featured status');
    }
  };

  const togglePublish = async (project: Project) => {
    try {
      const updated = await projectsApi.updateProject(project.id, {
        is_published: !project.is_published,
      });
      setProjects((prev) => prev.map((p) => (p.id === project.id ? updated : p)));
    } catch (err) {
      alert('Failed to toggle publish status');
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-mono text-emerald-400 mb-1">PROJECT CATALOG</div>
          <h1 className="text-2xl sm:text-3xl font-black text-white font-mono">
            Project Management
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            Create, update, toggle visibility, and configure media assets for all projects.
          </p>
        </div>

        <Link
          to="/admin/projects/new"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-semibold text-dark-950 bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 shadow-glow-green transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Project</span>
        </Link>
      </div>

      {/* Filter and Search Bar */}
      <div className="rounded-2xl glass-panel p-4 border border-white/5 flex flex-col sm:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects by title or tech tags..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-input text-white text-xs placeholder:text-slate-500"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="w-full sm:w-56 px-3 py-2.5 rounded-xl glass-input text-white text-xs bg-dark-900 border border-white/10"
        >
          <option value="all">All Categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* Projects Table */}
      <div className="rounded-2xl glass-panel border border-white/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 bg-dark-900/80 text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                <th className="p-4">Project</th>
                <th className="p-4">Category</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-center">Featured</th>
                <th className="p-4 text-center">Visibility</th>
                <th className="p-4 text-center">Views</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-xs font-mono">
              {loading ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-500">
                    Loading project catalog...
                  </td>
                </tr>
              ) : projects.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-500">
                    No projects found. Click "Add New Project" to create one.
                  </td>
                </tr>
              ) : (
                projects.map((proj) => (
                  <tr key={proj.id} className="hover:bg-white/[0.02] transition-colors">
                    {/* Project info */}
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-10 rounded-lg overflow-hidden bg-dark-900 border border-white/10 flex-shrink-0">
                          {proj.thumbnail_url ? (
                            <img src={proj.thumbnail_url} alt="" className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-[9px] text-slate-600">
                              N/A
                            </div>
                          )}
                        </div>
                        <div>
                          <div className="font-bold text-white max-w-xs truncate">
                            {proj.title}
                          </div>
                          <div className="text-[11px] text-slate-500 truncate max-w-xs">
                            {proj.tech_stack}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="p-4 text-slate-300">
                      {proj.category?.name || 'General'}
                    </td>

                    {/* Status */}
                    <td className="p-4">
                      <span className="px-2 py-0.5 rounded text-[10px] bg-white/5 text-slate-300 border border-white/10">
                        {proj.status}
                      </span>
                    </td>

                    {/* Featured toggle */}
                    <td className="p-4 text-center">
                      <button
                        onClick={() => toggleFeatured(proj)}
                        className={`p-1.5 rounded-lg transition-colors ${
                          proj.is_featured
                            ? 'text-amber-400 bg-amber-500/15'
                            : 'text-slate-600 hover:text-slate-400'
                        }`}
                        title="Toggle Featured"
                      >
                        <Star className={`w-4 h-4 ${proj.is_featured ? 'fill-amber-400' : ''}`} />
                      </button>
                    </td>

                    {/* Visibility toggle */}
                    <td className="p-4 text-center">
                      <button
                        onClick={() => togglePublish(proj)}
                        className={`px-2 py-1 rounded text-[10px] transition-colors ${
                          proj.is_published
                            ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                            : 'bg-rose-500/15 text-rose-400 border border-rose-500/30'
                        }`}
                      >
                        {proj.is_published ? 'Published' : 'Draft'}
                      </button>
                    </td>

                    {/* Views */}
                    <td className="p-4 text-center text-slate-400">
                      {proj.views_count}
                    </td>

                    {/* Actions */}
                    <td className="p-4 text-right space-x-1">
                      <Link
                        to={`/projects/${proj.slug}`}
                        target="_blank"
                        className="p-1.5 inline-block text-slate-400 hover:text-white"
                        title="View Public Page"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </Link>
                      <Link
                        to={`/admin/projects/edit/${proj.id}`}
                        className="p-1.5 inline-block text-slate-400 hover:text-emerald-400"
                        title="Edit Project"
                      >
                        <Edit3 className="w-4 h-4" />
                      </Link>
                      <button
                        onClick={() => handleDelete(proj.id, proj.title)}
                        className="p-1.5 inline-block text-slate-400 hover:text-rose-400"
                        title="Delete Project"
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
