import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ExternalLink, Download, ArrowLeft, Eye, Calendar,
  Layers, CheckCircle2, Video, Star, Sparkles
} from 'lucide-react';
import { GithubIcon } from '../components/SocialIcons';
import { Project } from '../types';
import { projectsApi, analyticsApi } from '../services/api';
import { ProjectCard } from '../components/ProjectCard';

export const ProjectDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [project, setProject] = useState<Project | null>(null);
  const [relatedProjects, setRelatedProjects] = useState<Project[]>([]);
  const [activeImage, setActiveImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    analyticsApi.trackView(`/projects/${slug}`);

    const loadProject = async () => {
      setLoading(true);
      try {
        const data = await projectsApi.getProject(slug);
        setProject(data);
        setActiveImage(data.thumbnail_url || (data.images?.[0]?.image_url ?? null));

        if (data.category_id) {
          const related = await projectsApi.getProjects({
            category_id: data.category_id,
            per_page: 3,
          });
          setRelatedProjects(related.items.filter((p) => p.id !== data.id));
        }
      } catch (err) {
        console.error('Project not found', err);
      } finally {
        setLoading(false);
      }
    };

    loadProject();
  }, [slug]);

  if (loading) {
    return (
      <div className="pt-36 pb-24 max-w-5xl mx-auto px-4 text-center space-y-4">
        <div className="w-10 h-10 rounded-full border-2 border-[#0F6254] dark:border-emerald-400 border-t-transparent animate-spin mx-auto" />
        <p className="text-xs font-mono text-slate-500 dark:text-slate-400">LOADING CASE STUDY...</p>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="pt-36 pb-24 max-w-xl mx-auto px-4 text-center space-y-4">
        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          Project Not Found
        </h2>
        <p className="text-slate-600 dark:text-slate-400 text-sm">
          The requested project might have been moved or unpublished.
        </p>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono text-[#0F6254] dark:text-emerald-400 bg-teal-50 dark:bg-emerald-500/10 border border-[#0F6254]/25 dark:border-emerald-500/30"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Projects Archive</span>
        </Link>
      </div>
    );
  }

  const techList = project.tech_stack
    ? project.tech_stack.split(',').map((s) => s.trim()).filter(Boolean)
    : [];

  let featuresList: string[] = [];
  if (project.features) {
    try {
      featuresList = JSON.parse(project.features);
    } catch {
      featuresList = project.features.split('\n').filter((f) => f.trim().length > 0);
    }
  }

  return (
    <div className="pt-28 pb-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      {/* Back button & Category Breadcrumb */}
      <div className="flex items-center justify-between gap-4">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <div className="flex items-center gap-2">
          {project.category && (
            <span className="px-3 py-1 rounded-lg bg-teal-50 dark:bg-emerald-500/10 text-[#0F6254] dark:text-emerald-400 border border-[#0F6254]/20 dark:border-emerald-500/20 text-xs font-mono">
              {project.category.name}
            </span>
          )}
          <span className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-900/10 dark:border-white/10 text-xs font-mono">
            {project.status}
          </span>
        </div>
      </div>

      {/* Main Title & Action Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
            {project.title}
          </h1>
          {project.is_featured && (
            <span
              className="p-2 rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-300/60 dark:border-amber-500/30 text-amber-600 dark:text-amber-400 flex-shrink-0"
              title="Featured Work"
            >
              <Star className="w-5 h-5 fill-amber-500 dark:fill-amber-400" />
            </span>
          )}
        </div>

        <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
          {project.summary}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          {project.live_demo_url && (
            <a
              href={project.live_demo_url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-[#0F6254] hover:bg-[#0B4D42] dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-slate-950 shadow-sm transition-all"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Launch Live Demo</span>
            </a>
          )}

          {project.github_url && (
            <a
              href={project.github_url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-800 dark:text-white bg-white dark:bg-white/5 hover:bg-slate-50 dark:hover:bg-white/10 border border-slate-900/10 dark:border-white/15 transition-all"
            >
              <GithubIcon className="w-4 h-4" />
              <span>Source Code</span>
            </a>
          )}

          {project.download_url && (
            <a
              href={project.download_url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-[#0F6254] dark:text-emerald-300 bg-teal-50 dark:bg-emerald-500/10 hover:bg-teal-100/70 dark:hover:bg-emerald-500/20 border border-[#0F6254]/25 dark:border-emerald-500/30 transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Download Software</span>
            </a>
          )}

          <div className="ml-auto text-xs font-mono text-slate-500 dark:text-slate-400 flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <Eye className="w-4 h-4 text-[#0D7A68] dark:text-emerald-400" />
              <span>{project.views_count} Views</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-slate-400" />
              <span>{new Date(project.created_at).toLocaleDateString()}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Showcase Visual Gallery */}
      <div className="space-y-4">
        <div className="relative rounded-3xl overflow-hidden editorial-card aspect-video max-h-[520px] w-full bg-slate-100 dark:bg-[#0D111A]">
          {activeImage ? (
            <img
              src={activeImage}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-slate-400 font-mono text-sm">
              No Screenshots Provided
            </div>
          )}
        </div>

        {project.images && project.images.length > 0 && (
          <div className="flex items-center gap-3 overflow-x-auto pb-2">
            {project.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(img.image_url)}
                className={`relative w-24 h-16 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all ${
                  activeImage === img.image_url
                    ? 'border-[#0F6254] dark:border-emerald-400 scale-105 shadow-sm'
                    : 'border-slate-900/10 dark:border-white/10 hover:border-slate-900/30 opacity-75 hover:opacity-100'
                }`}
              >
                <img src={img.image_url} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Video Demonstration (if present) */}
      {project.demo_video_url && (
        <div className="rounded-3xl editorial-card p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono text-[#0D7A68] dark:text-emerald-400 uppercase tracking-wider">
            <Video className="w-4 h-4" />
            <span>Video Demonstration</span>
          </div>
          <div className="rounded-2xl overflow-hidden border border-slate-900/10 dark:border-white/10 aspect-video max-h-[450px] bg-slate-950">
            {project.demo_video_url.includes('youtube.com') || project.demo_video_url.includes('youtu.be') ? (
              <iframe
                src={project.demo_video_url.replace('watch?v=', 'embed/')}
                title="Demo Video"
                className="w-full h-full"
                allowFullScreen
              />
            ) : (
              <video src={project.demo_video_url} controls className="w-full h-full object-contain" />
            )}
          </div>
        </div>
      )}

      {/* Grid: Deep Technical Description & Key Features */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 rounded-3xl editorial-card p-8 space-y-6">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#0D7A68] dark:text-emerald-400" />
            <span>Architecture &amp; Implementation Overview</span>
          </h2>

          <div className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed whitespace-pre-line space-y-4">
            {project.description}
          </div>

          {featuresList.length > 0 && (
            <div className="space-y-3 pt-4 border-t border-slate-900/[0.06] dark:border-white/[0.06]">
              <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white tracking-wide">
                Key Capabilities &amp; Features
              </h3>
              <div className="grid grid-cols-1 gap-2.5">
                {featuresList.map((feat, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-900/[0.06] dark:border-white/[0.06]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#0D7A68] dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span className="text-xs text-slate-700 dark:text-slate-300 leading-normal">{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar: Tech Stack & Metadata */}
        <div className="lg:col-span-4 space-y-6">
          <div className="rounded-3xl editorial-card p-6 space-y-5">
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#0D7A68] dark:text-emerald-400" />
              <span>Technology Stack</span>
            </h3>

            <div className="flex flex-wrap gap-2">
              {techList.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-xs font-mono rounded-lg bg-teal-50 dark:bg-emerald-500/10 text-[#0F6254] dark:text-emerald-300 border border-[#0F6254]/15 dark:border-emerald-500/20"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-900/[0.06] dark:border-white/[0.06] space-y-3 text-xs">
              <div className="flex justify-between text-slate-500 dark:text-slate-400">
                <span>Status:</span>
                <span className="font-mono text-[#0D7A68] dark:text-emerald-400 font-medium">{project.status}</span>
              </div>
              <div className="flex justify-between text-slate-500 dark:text-slate-400">
                <span>Category:</span>
                <span className="font-mono text-slate-900 dark:text-white">{project.category?.name || 'General'}</span>
              </div>
              <div className="flex justify-between text-slate-500 dark:text-slate-400">
                <span>Total Views:</span>
                <span className="font-mono text-slate-900 dark:text-white">{project.views_count}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <div className="pt-12 border-t border-slate-900/[0.08] dark:border-white/[0.08] space-y-8">
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Related Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProjects.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
