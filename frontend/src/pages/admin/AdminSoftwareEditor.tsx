import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, Save, Upload, Plus, Terminal, AlertCircle,
  Loader2, FileText, CheckCircle2
} from 'lucide-react';
import { Software } from '../../types';
import { softwareApi, uploadsApi } from '../../services/api';

export const AdminSoftwareEditor: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const isEditing = Boolean(id);
  const navigate = useNavigate();

  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadingBinary, setUploadingBinary] = useState(false);

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    short_description: '',
    full_description: '',
    icon_url: '',
    os_compatibility: 'Windows 10/11, Linux, macOS',
    category: 'AI / Developer Tool',
    installation_instructions: '',
    is_published: true,
    // Initial release data
    initial_version: 'v1.0.0',
    file_url: '',
    file_size_mb: 0.0,
    release_notes: '',
  });

  // Adding release state (when editing existing software)
  const [newRelease, setNewRelease] = useState({
    version: '',
    release_notes: '',
    changelog: '',
    file_url: '',
    file_size_mb: 0.0,
    is_latest: true,
  });
  const [addingRelease, setAddingRelease] = useState(false);
  const [softwareDetails, setSoftwareDetails] = useState<Software | null>(null);

  useEffect(() => {
    if (isEditing && id) {
      const loadSoftware = async () => {
        try {
          const soft = await softwareApi.getSoftware(id);
          setSoftwareDetails(soft);
          setFormData({
            name: soft.name,
            slug: soft.slug,
            short_description: soft.short_description,
            full_description: soft.full_description,
            icon_url: soft.icon_url || '',
            os_compatibility: soft.os_compatibility,
            category: soft.category,
            installation_instructions: soft.installation_instructions || '',
            is_published: soft.is_published,
            initial_version: '',
            file_url: '',
            file_size_mb: 0,
            release_notes: '',
          });
        } catch (err) {
          setError('Failed to load software details');
        } finally {
          setLoading(false);
        }
      };
      loadSoftware();
    }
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

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, isNewReleaseSection = false) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingBinary(true);
    try {
      const res = await uploadsApi.uploadFile(file);
      if (isNewReleaseSection) {
        setNewRelease((prev) => ({
          ...prev,
          file_url: res.url,
          file_size_mb: res.size_mb,
        }));
      } else {
        setFormData((prev) => ({
          ...prev,
          file_url: res.url,
          file_size_mb: res.size_mb,
        }));
      }
    } catch (err: any) {
      alert(err.response?.data?.detail || 'Failed to upload binary');
    } finally {
      setUploadingBinary(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      if (isEditing && id) {
        await softwareApi.updateSoftware(Number(id), formData);
      } else {
        await softwareApi.createSoftware(formData);
      }
      navigate('/admin/software');
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to save software');
    } finally {
      setSaving(false);
    }
  };

  const handleAddRelease = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id || !newRelease.version || !newRelease.file_url) return;
    setAddingRelease(true);
    try {
      await softwareApi.addRelease(Number(id), newRelease);
      const updated = await softwareApi.getSoftware(id);
      setSoftwareDetails(updated);
      setNewRelease({
        version: '',
        release_notes: '',
        changelog: '',
        file_url: '',
        file_size_mb: 0,
        is_latest: true,
      });
      alert('New release version added successfully!');
    } catch (err: any) {
      alert('Failed to add release');
    } finally {
      setAddingRelease(false);
    }
  };

  if (loading) {
    return (
      <div className="pt-20 text-center text-xs font-mono text-slate-400">
        <Loader2 className="w-8 h-8 animate-spin mx-auto text-emerald-400 mb-2" />
        LOADING SOFTWARE DETAILS...
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-16">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/admin/software')}
          className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Software Hub</span>
        </button>

        <h1 className="text-xl font-bold text-white font-mono">
          {isEditing ? `Edit: ${formData.name}` : 'New Software Distribution'}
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
        <div className="rounded-3xl glass-panel p-6 sm:p-8 border border-white/5 space-y-6">
          <h2 className="text-base font-bold text-white font-mono border-b border-white/5 pb-3">
            Package Details
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5 sm:col-span-2">
              <label className="text-xs font-mono text-slate-300">Software Name *</label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. EdgeML Vision Studio"
                className="w-full px-4 py-2.5 rounded-xl glass-input text-white text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-slate-300">Category</label>
              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                placeholder="e.g. AI / Computer Vision Tool"
                className="w-full px-4 py-2.5 rounded-xl glass-input text-white text-xs font-mono"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-slate-300">OS Compatibility</label>
              <input
                type="text"
                name="os_compatibility"
                value={formData.os_compatibility}
                onChange={handleChange}
                placeholder="Windows 10/11, Ubuntu, macOS"
                className="w-full px-4 py-2.5 rounded-xl glass-input text-white text-xs font-mono"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-300">Short Summary *</label>
            <input
              type="text"
              name="short_description"
              required
              value={formData.short_description}
              onChange={handleChange}
              placeholder="Quick one-line summary"
              className="w-full px-4 py-2.5 rounded-xl glass-input text-white text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-300">Detailed Description *</label>
            <textarea
              name="full_description"
              rows={5}
              required
              value={formData.full_description}
              onChange={handleChange}
              placeholder="Comprehensive features, supported models, GPU requirements..."
              className="w-full px-4 py-2.5 rounded-xl glass-input text-white text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-300">Installation Instructions (Markdown)</label>
            <textarea
              name="installation_instructions"
              rows={4}
              value={formData.installation_instructions}
              onChange={handleChange}
              placeholder="e.g. Download and extract ZIP, run setup.exe..."
              className="w-full px-4 py-2.5 rounded-xl glass-input text-white text-xs font-mono"
            />
          </div>
        </div>

        {/* Initial Release when creating new software */}
        {!isEditing && (
          <div className="rounded-3xl glass-panel p-6 sm:p-8 border border-white/5 space-y-6">
            <h2 className="text-base font-bold text-white font-mono border-b border-white/5 pb-3">
              Initial Release Package
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-slate-300">Version String</label>
                <input
                  type="text"
                  name="initial_version"
                  value={formData.initial_version}
                  onChange={handleChange}
                  placeholder="v1.0.0"
                  className="w-full px-4 py-2 rounded-xl glass-input text-white text-xs font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-slate-300">Binary Download File / URL</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    name="file_url"
                    value={formData.file_url}
                    onChange={handleChange}
                    placeholder="https://... or upload local binary"
                    className="flex-1 px-4 py-2 rounded-xl glass-input text-white text-xs font-mono"
                  />
                  <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20 cursor-pointer text-xs font-mono flex-shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{uploadingBinary ? '...' : 'Upload'}</span>
                    <input
                      type="file"
                      onChange={(e) => handleFileUpload(e, false)}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-slate-300">Initial Release Notes</label>
              <input
                type="text"
                name="release_notes"
                value={formData.release_notes}
                onChange={handleChange}
                placeholder="Stable initial release."
                className="w-full px-4 py-2 rounded-xl glass-input text-white text-xs"
              />
            </div>
          </div>
        )}

        <div className="flex justify-end gap-3">
          <button
            type="submit"
            disabled={saving}
            className="px-8 py-3 rounded-xl font-semibold text-xs font-mono text-dark-950 bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 shadow-glow-green transition-all"
          >
            {saving ? 'Saving...' : isEditing ? 'Update Software Info' : 'Create Software'}
          </button>
        </div>
      </form>

      {/* When editing: Add New Version Release Form */}
      {isEditing && (
        <div className="rounded-3xl glass-panel p-6 sm:p-8 border border-white/5 space-y-6 mt-12">
          <h2 className="text-base font-bold text-white font-mono border-b border-white/5 pb-3">
            Publish New Version Release
          </h2>

          <form onSubmit={handleAddRelease} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-slate-300">New Version (e.g. v1.3.0) *</label>
                <input
                  type="text"
                  required
                  value={newRelease.version}
                  onChange={(e) => setNewRelease({ ...newRelease, version: e.target.value })}
                  placeholder="v1.3.0"
                  className="w-full px-4 py-2 rounded-xl glass-input text-white text-xs font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-slate-300">Installer / ZIP File *</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={newRelease.file_url}
                    onChange={(e) => setNewRelease({ ...newRelease, file_url: e.target.value })}
                    placeholder="URL or upload file..."
                    className="flex-1 px-4 py-2 rounded-xl glass-input text-white text-xs font-mono"
                  />
                  <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20 cursor-pointer text-xs font-mono flex-shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload</span>
                    <input
                      type="file"
                      onChange={(e) => handleFileUpload(e, true)}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-slate-300">Release Notes</label>
              <input
                type="text"
                value={newRelease.release_notes}
                onChange={(e) => setNewRelease({ ...newRelease, release_notes: e.target.value })}
                placeholder="Highlights of this build"
                className="w-full px-4 py-2 rounded-xl glass-input text-white text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-slate-300">Changelog Details</label>
              <textarea
                rows={3}
                value={newRelease.changelog}
                onChange={(e) => setNewRelease({ ...newRelease, changelog: e.target.value })}
                placeholder="- Feature: Added XYZ&#10;- Bugfix: Resolved memory leak..."
                className="w-full px-4 py-2 rounded-xl glass-input text-white text-xs font-mono"
              />
            </div>

            <button
              type="submit"
              disabled={addingRelease || !newRelease.version || !newRelease.file_url}
              className="px-6 py-2.5 rounded-xl font-semibold text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 hover:bg-emerald-500/20 disabled:opacity-40"
            >
              {addingRelease ? 'Publishing Release...' : 'Add Version Release'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
