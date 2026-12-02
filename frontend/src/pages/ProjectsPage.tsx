import React, { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { ProjectCard } from '../components/ProjectCard';
import { Project, Category } from '../types';
import { projectsApi, categoriesApi, analyticsApi } from '../services/api';

export const ProjectsPage: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [page, setPage] = useState<number>(1);
  const [total, setTotal] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    analyticsApi.trackView('/projects');
    const loadCategories = async () => {
      try {
        const cats = await categoriesApi.getCategories();
        setCategories(cats);
      } catch (err) {
        console.error('Failed to load categories', err);
      }
    };
    loadCategories();
  }, []);

  useEffect(() => {
    const fetchProjects = async () => {
      setLoading(true);
      try {
        const res = await projectsApi.getProjects({
          category_slug: selectedCategory === 'all' ? undefined : selectedCategory,
          search: searchQuery.trim() || undefined,
          status: selectedStatus === 'all' ? undefined : selectedStatus,
          page,
          per_page: 9,
        });
        setProjects(res.items);
        setTotal(res.total);
      } catch (err) {
        console.error('Failed to load projects', err);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(() => {
      fetchProjects();
    }, 200);

    return () => clearTimeout(timer);
  }, [selectedCategory, searchQuery, selectedStatus, page]);

  const clearFilters = () => {
    setSelectedCategory('all');
    setSelectedStatus('all');
    setSearchQuery('');
    setPage(1);
  };

  return (
    <div>
      {/* Editorial Header Band */}
      <div className="pt-32 pb-12 hero-editorial-mesh border-b border-slate-900/[0.06] dark:border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#0D7A68] dark:text-emerald-400">
            PORTFOLIO &amp; RESEARCH ARCHIVE
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Projects &amp; Intelligent Systems
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-base max-w-2xl mx-auto">
            A curated showcase of AI models, machine learning architectures, web platforms, and standalone utilities built for real-world execution.
          </p>
        </div>
      </div>

      <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Search & Filter Controls */}
        <div className="rounded-2xl editorial-card p-6 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            {/* Search bar */}
            <div className="md:col-span-8 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Search projects by title, keywords, or tech stack (e.g. PyTorch, ViT, FastAPI)..."
                className="w-full pl-11 pr-10 py-3 rounded-xl editorial-input text-sm placeholder:text-slate-400"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Status filter */}
            <div className="md:col-span-4 flex items-center gap-2">
              <select
                value={selectedStatus}
                onChange={(e) => {
                  setSelectedStatus(e.target.value);
                  setPage(1);
                }}
                className="w-full px-4 py-3 rounded-xl editorial-input text-sm"
              >
                <option value="all">All Statuses</option>
                <option value="Completed">Completed</option>
                <option value="In Development">In Development</option>
                <option value="Beta">Beta</option>
                <option value="Research">Research</option>
              </select>

              {(selectedCategory !== 'all' || selectedStatus !== 'all' || searchQuery) && (
                <button
                  onClick={clearFilters}
                  className="px-3.5 py-3 rounded-xl text-xs font-mono text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 border border-slate-900/10 dark:border-white/10 flex-shrink-0"
                  title="Reset filters"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          {/* Categories Pills */}
          <div className="flex flex-wrap gap-2 pt-3 border-t border-slate-900/[0.06] dark:border-white/[0.06]">
            <button
              onClick={() => {
                setSelectedCategory('all');
                setPage(1);
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all ${
                selectedCategory === 'all'
                  ? 'bg-[#0F6254] text-white dark:bg-emerald-500 dark:text-slate-950 font-semibold'
                  : 'bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-900/5 dark:border-white/10'
              }`}
            >
              All Categories ({total})
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.slug);
                  setPage(1);
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all ${
                  selectedCategory === cat.slug
                    ? 'bg-[#0F6254] text-white dark:bg-emerald-500 dark:text-slate-950 font-semibold'
                    : 'bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-900/5 dark:border-white/10'
                }`}
              >
                {cat.name} {cat.project_count !== undefined && `(${cat.project_count})`}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="h-80 rounded-2xl editorial-card animate-pulse" />
            ))}
          </div>
        ) : projects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 rounded-2xl editorial-card space-y-4">
            <p className="text-slate-600 dark:text-slate-400 text-sm">
              No projects matched your criteria.
            </p>
            <button
              onClick={clearFilters}
              className="px-4 py-2 rounded-xl text-xs font-mono text-[#0F6254] dark:text-emerald-400 bg-teal-50 dark:bg-emerald-500/10 border border-[#0F6254]/20 dark:border-emerald-500/30"
            >
              Clear Search &amp; Filters
            </button>
          </div>
        )}

        {/* Pagination */}
        {total > 9 && (
          <div className="flex items-center justify-center gap-3 pt-6">
            <button
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
              className="px-4 py-2 rounded-xl text-xs font-mono text-slate-700 dark:text-slate-300 bg-white dark:bg-white/5 border border-slate-900/10 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/10 disabled:opacity-40"
            >
              Previous
            </button>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
              Page {page} of {Math.ceil(total / 9)}
            </span>
            <button
              disabled={page >= Math.ceil(total / 9)}
              onClick={() => setPage((p) => p + 1)}
              className="px-4 py-2 rounded-xl text-xs font-mono text-slate-700 dark:text-slate-300 bg-white dark:bg-white/5 border border-slate-900/10 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/10 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
