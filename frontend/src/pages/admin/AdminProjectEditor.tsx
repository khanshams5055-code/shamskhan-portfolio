import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft, Save, Upload, Plus, Trash2, Image as ImageIcon,
  CheckCircle2, AlertCircle, Loader2, Video, Globe, Download
} from 'lucide-react';
import { Category, Project, ProjectImage } from '../../types';
import { projectsApi, categoriesApi, uploadsApi } from '../../services/api';

export const AdminProjectEditor: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const isEditing = Boolean(id);
  const navigate = useNavigate();

  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadingThumb, setUploadingThumb] = useState(false);
  const [uploadingScreenshots, setUploadingScreenshots] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    summary: '',
    description: '',
    category_id: 1,
    thumbnail_url: '',
    demo_video_url: '',
    live_demo_url: '',
    github_url: '',
    download_url: '',
    tech_stack: '',
    features: '',
    status: 'Completed',
    is_featured: false,
    is_published: true,
  });

  const [screenshots, setScreenshots] = useState<Array<{ image_url: string; caption?: string }>>([]);

  useEffect(() => {
    const init = async () => {
      try {
        const cats = await categoriesApi.getCategories();
        setCategories(cats);
        if (cats.length > 0 && !isEditing) {
          setFormData((prev) => ({ ...prev, category_id: cats[0].id }));
        }

        if (isEditing && id) {
          const project = await projectsApi.getProject(id);
          setFormData({
            title: project.title,
            slug: project.slug,
            summary: project.summary,
            description: project.description,
            category_id: project.category_id,
            thumbnail_url: project.thumbnail_url || '',
            demo_video_url: project.demo_video_url || '',
            live_demo_url: project.live_demo_url || '',
            github_url: project.github_url || '',
            download_url: project.download_url || '',
            tech_stack: project.tech_stack,
            features: project.features || '',
            status: project.status,
            is_featured: project.is_featured,
            is_published: project.is_published,
          });

          if (project.images) {
            setScreenshots(project.images.map((img) => ({ image_url: img.image_url, caption: img.caption })));
          }
        }
      } catch (err: any) {
        setError('Failed to load project details');
      } finally {
        setLoading(false);
      }
    };

    init();
  }, [id, isEditing]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleThumbnailUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingThumb(true);
    try {
      const res = await uploadsApi.uploadImage(file);
      setFormData((prev) => ({ ...prev, thumbnail_url: res.url }));
    } catch (err: any) {
      alert(err.response?.data?.detail || 'Failed to upload image');
    } finally {
      setUploadingThumb(false);
    }
  };

  const handleScreenshotsUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setUploadingScreenshots(true);
    try {
      const newShots = [...screenshots];
      for (let i = 0; i < files.length; i++) {
        const res = await uploadsApi.uploadImage(files[i]);
        newShots.push({ image_url: res.url, caption: files[i].name });
      }
      setScreenshots(newShots);
    } catch (err: any) {
      alert(err.response?.data?.detail || 'Failed to upload screenshot');
    } finally {
      setUploadingScreenshots(false);
    }
  };

  const removeScreenshot = (index: number) => {
    setScreenshots((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const payload: any = {
      ...formData,
      category_id: Number(formData.category_id),
      images: screenshots.map((s, idx) => ({
        image_url: s.image_url,
        caption: s.caption || '',
        sort_order: idx + 1,
      })),
    };

    try {
      if (isEditing && id) {
        await projectsApi.updateProject(Number(id), payload);
      } else {
        await projectsApi.createProject(payload);
      }
      navigate('/admin/projects');
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to save project');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="pt-20 text-center text-xs font-mono text-slate-400">
        <Loader2 className="w-8 h-8 animate-spin mx-auto text-emerald-400 mb-2" />
        LOADING PROJECT DATA...
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-16">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/admin/projects')}
          className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Projects</span>
        </button>

        <h1 className="text-xl font-bold text-white font-mono">
          {isEditing ? `Edit: ${formData.title}` : 'Create New Project'}
        </h1>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Main Form */}
      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* Basic Information */}
        <div className="rounded-3xl glass-panel p-6 sm:p-8 border border-white/5 space-y-6">
          <h2 className="text-base font-bold text-white font-mono border-b border-white/5 pb-3">
            Core Metadata
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5 sm:col-span-2">
              <label className="text-xs font-mono text-slate-300">
                Project Title <span className="text-emerald-400">*</span>
              </label>
              <input
                type="text"
                name="title"
                required
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g. NeuroVision AI Medical Diagnostic Assistant"
                className="w-full px-4 py-2.5 rounded-xl glass-input text-white text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-slate-300">
                Slug (URL Identifier)
              </label>
              <input
                type="text"
                name="slug"
                value={formData.slug}
                onChange={handleChange}
                placeholder="Leave blank to auto-generate from title"
                className="w-full px-4 py-2.5 rounded-xl glass-input text-white text-xs font-mono placeholder:text-slate-600"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-slate-300">
                Category <span className="text-emerald-400">*</span>
              </label>
              <select
                name="category_id"
                value={formData.category_id}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl glass-input text-white text-xs bg-dark-900 border border-white/10"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-300">
              Short Summary <span className="text-emerald-400">*</span>
            </label>
            <input
              type="text"
              name="summary"
              required
              value={formData.summary}
              onChange={handleChange}
              placeholder="1-2 sentences summarizing what this project does and its impact"
              className="w-full px-4 py-2.5 rounded-xl glass-input text-white text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-300">
              Detailed Architecture & Description <span className="text-emerald-400">*</span>
            </label>
            <textarea
              name="description"
              rows={6}
              required
              value={formData.description}
              onChange={handleChange}
              placeholder="Full technical explanation, model architecture, training methodology, benchmarks, etc."
              className="w-full px-4 py-2.5 rounded-xl glass-input text-white text-sm leading-relaxed"
            />
          </div>
        </div>

        {/* Media & Uploads */}
        <div className="rounded-3xl glass-panel p-6 sm:p-8 border border-white/5 space-y-6">
          <h2 className="text-base font-bold text-white font-mono border-b border-white/5 pb-3">
            Media & Visual Assets
          </h2>

          {/* Thumbnail */}
          <div className="space-y-3">
            <label className="text-xs font-mono text-slate-300">
              Primary Thumbnail Image
            </label>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="w-40 h-24 rounded-xl bg-dark-900 border border-white/10 overflow-hidden flex-shrink-0 flex items-center justify-center">
                {formData.thumbnail_url ? (
                  <img src={formData.thumbnail_url} alt="" className="w-full h-full object-cover" />
                ) : (
                  <ImageIcon className="w-6 h-6 text-slate-600" />
                )}
              </div>
              <div className="flex-1 space-y-2 w-full">
                <input
                  type="text"
                  name="thumbnail_url"
                  value={formData.thumbnail_url}
                  onChange={handleChange}
                  placeholder="Paste image URL or upload directly..."
                  className="w-full px-4 py-2 rounded-xl glass-input text-white text-xs font-mono"
                />
                <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20 cursor-pointer transition-colors">
                  <Upload className="w-3.5 h-3.5" />
                  <span>{uploadingThumb ? 'Uploading Image...' : 'Upload Image File'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleThumbnailUpload}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          </div>

          {/* Multiple Screenshots */}
          <div className="space-y-3 pt-4 border-t border-white/5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-mono text-slate-300">
                Additional Screenshots & Gallery
              </label>
              <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10 cursor-pointer transition-colors">
                <Plus className="w-3.5 h-3.5 text-emerald-400" />
                <span>{uploadingScreenshots ? 'Uploading...' : 'Add Screenshots'}</span>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleScreenshotsUpload}
                  className="hidden"
                />
              </label>
            </div>

            {screenshots.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {screenshots.map((shot, idx) => (
                  <div key={idx} className="relative rounded-xl overflow-hidden border border-white/10 aspect-video group">
                    <img src={shot.image_url} alt="" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removeScreenshot(idx)}
                      className="absolute top-1.5 right-1.5 p-1 rounded-md bg-dark-950/80 text-rose-400 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Demo Video URL */}
          <div className="space-y-1.5 pt-2">
            <label className="text-xs font-mono text-slate-300">
              Demo Video URL (YouTube, Vimeo, or MP4 link)
            </label>
            <input
              type="text"
              name="demo_video_url"
              value={formData.demo_video_url}
              onChange={handleChange}
              placeholder="https://youtube.com/watch?v=... or direct MP4 URL"
              className="w-full px-4 py-2.5 rounded-xl glass-input text-white text-xs font-mono"
            />
          </div>
        </div>

        {/* Technical Stack, Features & Links */}
        <div className="rounded-3xl glass-panel p-6 sm:p-8 border border-white/5 space-y-6">
          <h2 className="text-base font-bold text-white font-mono border-b border-white/5 pb-3">
            Technical Stack & External Links
          </h2>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-300">
              Technology Stack (Comma separated) <span className="text-emerald-400">*</span>
            </label>
            <input
              type="text"
              name="tech_stack"
              required
              value={formData.tech_stack}
              onChange={handleChange}
              placeholder="e.g. Python, PyTorch, TorchVision, FastAPI, React, Docker"
              className="w-full px-4 py-2.5 rounded-xl glass-input text-white text-xs font-mono"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-300">
              Key Features (One feature per line)
            </label>
            <textarea
              name="features"
              rows={4}
              value={formData.features}
              onChange={handleChange}
              placeholder="Real-time multi-modal diagnostic scoring&#10;Sub-200ms inference latency with TensorRT&#10;Grad-CAM attention heatmap explainability"
              className="w-full px-4 py-2.5 rounded-xl glass-input text-white text-xs font-mono leading-relaxed"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-slate-300">Live Demo URL</label>
              <input
                type="text"
                name="live_demo_url"
                value={formData.live_demo_url}
                onChange={handleChange}
                placeholder="https://..."
                className="w-full px-4 py-2 rounded-xl glass-input text-white text-xs font-mono"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-slate-300">GitHub Repo URL</label>
              <input
                type="text"
                name="github_url"
                value={formData.github_url}
                onChange={handleChange}
                placeholder="https://github.com/..."
                className="w-full px-4 py-2 rounded-xl glass-input text-white text-xs font-mono"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-slate-300">Download Link</label>
              <input
                type="text"
                name="download_url"
                value={formData.download_url}
                onChange={handleChange}
                placeholder="/api/software/... or direct link"
                className="w-full px-4 py-2 rounded-xl glass-input text-white text-xs font-mono"
              />
            </div>
          </div>
        </div>

        {/* Status & Visibility */}
        <div className="rounded-3xl glass-panel p-6 sm:p-8 border border-white/5 space-y-4">
          <h2 className="text-base font-bold text-white font-mono border-b border-white/5 pb-3">
            Status & Publishing
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-center">
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-slate-300">Development Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-xl glass-input text-white text-xs bg-dark-900 border border-white/10"
              >
                <option value="Completed">Completed</option>
                <option value="In Development">In Development</option>
                <option value="Beta">Beta</option>
                <option value="Research">Research</option>
              </select>
            </div>

            <label className="flex items-center gap-3 cursor-pointer pt-3">
              <input
                type="checkbox"
                name="is_featured"
                checked={formData.is_featured}
                onChange={handleChange}
                className="w-4 h-4 rounded text-emerald-500 focus:ring-emerald-500 bg-dark-900 border-white/20"
              />
              <span className="text-xs font-mono text-slate-300">
                Mark as Featured Project
              </span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer pt-3">
              <input
                type="checkbox"
                name="is_published"
                checked={formData.is_published}
                onChange={handleChange}
                className="w-4 h-4 rounded text-emerald-500 focus:ring-emerald-500 bg-dark-900 border-white/20"
              />
              <span className="text-xs font-mono text-slate-300">
                Publish Live to Public Website
              </span>
            </label>
          </div>
        </div>

        {/* Submit Bar */}
        <div className="flex items-center justify-end gap-4 pt-4">
          <button
            type="button"
            onClick={() => navigate('/admin/projects')}
            className="px-6 py-3 rounded-xl text-xs font-mono text-slate-400 hover:text-white"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-xs font-mono text-dark-950 bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 shadow-glow-green transition-all disabled:opacity-50"
          >
            {saving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Saving Project...</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>{isEditing ? 'Save Changes' : 'Create & Publish Project'}</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
