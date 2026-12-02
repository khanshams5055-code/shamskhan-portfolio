import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, ArrowRight, Eye, Star } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const techList = project.tech_stack
    ? project.tech_stack.split(',').map((s) => s.trim()).filter(Boolean)
    : [];

  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case 'completed':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30';
      case 'in development':
        return 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30';
      case 'beta':
        return 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-500/30';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-white/10 dark:text-slate-300 dark:border-white/15';
    }
  };

  return (
    <div className="group relative rounded-2xl editorial-card editorial-card-hover flex flex-col overflow-hidden">
      {/* Thumbnail Area */}
      <div className="relative h-52 w-full overflow-hidden bg-slate-100 dark:bg-[#0D111A]">
        {project.thumbnail_url ? (
          <img
            src={project.thumbnail_url}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 dark:from-[#121826] dark:to-[#0C101A] text-slate-400 font-mono text-xs">
            No Preview Image
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent" />

        {/* Badges on Thumbnail */}
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
          {project.category && (
            <span className="px-2.5 py-1 text-[11px] font-semibold font-mono rounded-lg bg-white/95 dark:bg-[#090C12]/90 backdrop-blur-md text-[#0F6254] dark:text-emerald-400 border border-slate-900/10 dark:border-emerald-500/30 shadow-xs">
              {project.category.name}
            </span>
          )}
          {project.is_featured && (
            <span className="px-2 py-0.5 text-[10px] font-semibold font-mono rounded-lg bg-amber-50/95 dark:bg-amber-500/20 backdrop-blur-md text-amber-700 dark:text-amber-300 border border-amber-300/60 dark:border-amber-500/40 flex items-center gap-1 shadow-xs">
              <Star className="w-3 h-3 fill-amber-500 text-amber-500 dark:fill-amber-300 dark:text-amber-300" />
              <span>Featured</span>
            </span>
          )}
        </div>

        {/* Status Badge */}
        <div className="absolute top-3 right-3">
          <span
            className={`px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider rounded-md border backdrop-blur-md ${getStatusBadge(
              project.status
            )}`}
          >
            {project.status}
          </span>
        </div>

        {/* View Count */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1 text-[11px] font-mono text-white bg-slate-900/70 backdrop-blur-md px-2 py-0.5 rounded-md">
          <Eye className="w-3 h-3" />
          <span>{project.views_count}</span>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <Link
            to={`/projects/${project.slug}`}
            className="block font-display text-lg font-bold text-slate-900 dark:text-white group-hover:text-[#0F6254] dark:group-hover:text-emerald-400 transition-colors line-clamp-1"
          >
            {project.title}
          </Link>
          <p className="text-slate-600 dark:text-slate-400 text-sm line-clamp-2 leading-relaxed">
            {project.summary}
          </p>
        </div>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {techList.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-0.5 text-[11px] font-mono rounded-md bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-900/5 dark:border-white/10"
            >
              {tech}
            </span>
          ))}
          {techList.length > 4 && (
            <span className="px-2 py-0.5 text-[11px] font-mono rounded-md bg-slate-100 dark:bg-white/5 text-slate-500">
              +{techList.length - 4}
            </span>
          )}
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-slate-900/[0.06] dark:border-white/[0.06] flex items-center justify-between">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F6254] dark:text-emerald-400 hover:underline group/link"
          >
            <span>View Case Study</span>
            <ArrowRight className="w-3.5 h-3.5 transform group-hover/link:translate-x-1 transition-transform" />
          </Link>

          <div className="flex items-center gap-1.5">
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noreferrer"
                title="View GitHub Repository"
                className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
            )}
            {project.live_demo_url && (
              <a
                href={project.live_demo_url}
                target="_blank"
                rel="noreferrer"
                title="Open Live Demo"
                className="p-1.5 rounded-lg text-slate-500 hover:text-[#0F6254] dark:hover:text-emerald-400 hover:bg-teal-50 dark:hover:bg-emerald-500/10 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
