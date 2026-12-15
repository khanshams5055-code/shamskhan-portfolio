import React, { useState, useEffect } from 'react';
import {
  Save, Upload, Trash2, CheckCircle2, AlertCircle,
  Loader2, User, Lock, Eye, EyeOff
} from 'lucide-react';
import { SiteSettings } from '../../types';
import { settingsApi, uploadsApi, authApi } from '../../services/api';

export const AdminSettings: React.FC = () => {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [newSkill, setNewSkill] = useState('');

  // Admin Password Change State
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPasswords, setShowPasswords] = useState(false);
  const [pwSaving, setPwSaving] = useState(false);
  const [pwSuccess, setPwSuccess] = useState<string | null>(null);
  const [pwError, setPwError] = useState<string | null>(null);

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const data = await settingsApi.getSettings();
        setSettings(data);
      } catch (err) {
        setError('Failed to load settings');
      } finally {
        setLoading(false);
      }
    };

    loadSettings();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (!settings) return;
    setSettings({
      ...settings,
      [e.target.name]: e.target.value,
    });
    setSuccess(false);
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !settings) return;
    setUploadingAvatar(true);
    try {
      const res = await uploadsApi.uploadImage(file);
      setSettings({ ...settings, profile_image_url: res.url });
    } catch (err: any) {
      alert(err.response?.data?.detail || 'Failed to upload profile image');
    } finally {
      setUploadingAvatar(false);
    }
  };

  const handleAddSkill = () => {
    if (!newSkill.trim() || !settings) return;
    if (settings.skills.includes(newSkill.trim())) return;
    setSettings({
      ...settings,
      skills: [...settings.skills, newSkill.trim()],
    });
    setNewSkill('');
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    if (!settings) return;
    setSettings({
      ...settings,
      skills: settings.skills.filter((s) => s !== skillToRemove),
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSaving(true);
    setError(null);
    setSuccess(false);

    try {
      await settingsApi.updateSettings(settings);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 4000);
    } catch (err: any) {
      setError('Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwError(null);
    setPwSuccess(null);

    if (newPassword.length < 8) {
      setPwError('New password must be at least 8 characters long.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPwError('New password and confirm password do not match.');
      return;
    }

    setPwSaving(true);
    try {
      const res = await authApi.changePassword(currentPassword, newPassword);
      setPwSuccess(res.message || 'Password updated successfully!');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err: any) {
      setPwError(err.response?.data?.detail || 'Failed to update password. Check your current password.');
    } finally {
      setPwSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="pt-20 text-center text-xs font-mono text-slate-400">
        <Loader2 className="w-8 h-8 animate-spin mx-auto text-emerald-400 mb-2" />
        LOADING WEBSITE SETTINGS...
      </div>
    );
  }

  if (!settings) return null;

  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-16">
      {/* Header */}
      <div>
        <div className="text-xs font-mono text-emerald-400 mb-1">PLATFORM CONFIGURATION</div>
        <h1 className="text-2xl sm:text-3xl font-black text-white font-mono">
          Website Settings & Identity
        </h1>
        <p className="text-slate-400 text-xs sm:text-sm mt-1">
          Update all public copy, hero headlines, profile photos, contact channels, and skills without editing code.
        </p>
      </div>

      {success && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-emerald-400" />
          <span>Website settings successfully saved and applied immediately across all public pages!</span>
        </div>
      )}

      {error && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* Brand & Hero Settings */}
        <div className="rounded-3xl glass-panel p-6 sm:p-8 border border-white/5 space-y-6">
          <h2 className="text-base font-bold text-white font-mono border-b border-white/5 pb-3">
            Brand Identity & Landing Hero
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-slate-300">Website Name / Logo Text</label>
              <input
                type="text"
                name="website_title"
                value={settings.website_title}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl glass-input text-white text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-slate-300">Professional Title Badge</label>
              <input
                type="text"
                name="professional_title"
                value={settings.professional_title}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl glass-input text-white text-sm"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-300">Main Hero Heading</label>
            <input
              type="text"
              name="hero_heading"
              value={settings.hero_heading}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-xl glass-input text-white text-sm font-semibold"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-300">Hero Subheading</label>
            <input
              type="text"
              name="hero_subheading"
              value={settings.hero_subheading}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-xl glass-input text-white text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-300">Hero Description Paragraph</label>
            <textarea
              name="hero_description"
              rows={3}
              value={settings.hero_description}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-xl glass-input text-white text-sm leading-relaxed"
            />
          </div>
        </div>

        {/* Profile & Bio */}
        <div className="rounded-3xl glass-panel p-6 sm:p-8 border border-white/5 space-y-6">
          <h2 className="text-base font-bold text-white font-mono border-b border-white/5 pb-3">
            Profile Bio & Education
          </h2>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-emerald-500/30 flex-shrink-0 bg-dark-900">
              {settings.profile_image_url ? (
                <img src={settings.profile_image_url} alt="" className="w-full h-full object-cover" />
              ) : (
                <User className="w-full h-full p-4 text-slate-600" />
              )}
            </div>

            <div className="space-y-2 flex-1 w-full">
              <label className="text-xs font-mono text-slate-300">Profile Image</label>
              <input
                type="text"
                name="profile_image_url"
                value={settings.profile_image_url || ''}
                onChange={handleChange}
                placeholder="Paste Image URL or upload directly..."
                className="w-full px-4 py-2 rounded-xl glass-input text-white text-xs font-mono"
              />
              <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20 cursor-pointer transition-colors">
                <Upload className="w-3.5 h-3.5" />
                <span>{uploadingAvatar ? 'Uploading...' : 'Upload New Photo'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-300">Education Details</label>
            <input
              type="text"
              name="education"
              value={settings.education}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-xl glass-input text-white text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-300">About Intro</label>
            <textarea
              name="about_intro"
              rows={3}
              value={settings.about_intro}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-xl glass-input text-white text-sm leading-relaxed"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-300">My Journey</label>
            <textarea
              name="about_journey"
              rows={3}
              value={settings.about_journey}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-xl glass-input text-white text-sm leading-relaxed"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-300">My Goals</label>
            <textarea
              name="about_goals"
              rows={3}
              value={settings.about_goals}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-xl glass-input text-white text-sm leading-relaxed"
            />
          </div>
        </div>

        {/* Skills Management */}
        <div className="rounded-3xl glass-panel p-6 sm:p-8 border border-white/5 space-y-6">
          <h2 className="text-base font-bold text-white font-mono border-b border-white/5 pb-3">
            Technical Skills Arsenal
          </h2>

          <div className="flex gap-2">
            <input
              type="text"
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              placeholder="Add skill (e.g. PyTorch, Rust, Kubernetes)..."
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddSkill();
                }
              }}
              className="flex-1 px-4 py-2.5 rounded-xl glass-input text-white text-xs font-mono"
            />
            <button
              type="button"
              onClick={handleAddSkill}
              className="px-4 py-2.5 rounded-xl font-mono text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 hover:bg-emerald-500/20"
            >
              Add Skill
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {settings.skills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1.5 rounded-xl bg-dark-900 border border-white/10 text-xs font-mono text-slate-300 flex items-center gap-2"
              >
                <span>{skill}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveSkill(skill)}
                  className="text-slate-500 hover:text-rose-400"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* Contact & Social Links */}
        <div className="rounded-3xl glass-panel p-6 sm:p-8 border border-white/5 space-y-6">
          <h2 className="text-base font-bold text-white font-mono border-b border-white/5 pb-3">
            Contact Channels & Social Media
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-slate-300">Contact Email</label>
              <input
                type="email"
                name="contact_email"
                value={settings.contact_email}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl glass-input text-white text-xs font-mono"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-slate-300">WhatsApp / Phone Number</label>
              <input
                type="text"
                name="whatsapp_number"
                value={settings.whatsapp_number}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl glass-input text-white text-xs font-mono"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-slate-300">GitHub Profile URL</label>
              <input
                type="text"
                name="github_url"
                value={settings.github_url}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl glass-input text-white text-xs font-mono"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-slate-300">LinkedIn Profile URL</label>
              <input
                type="text"
                name="linkedin_url"
                value={settings.linkedin_url}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl glass-input text-white text-xs font-mono"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-slate-300">Twitter / X URL</label>
              <input
                type="text"
                name="twitter_url"
                value={settings.twitter_url}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl glass-input text-white text-xs font-mono"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-slate-300">Instagram Profile URL</label>
              <input
                type="text"
                name="instagram_url"
                value={settings.instagram_url || ''}
                onChange={handleChange}
                placeholder="https://instagram.com/your_handle"
                className="w-full px-4 py-2.5 rounded-xl glass-input text-white text-xs font-mono"
              />
            </div>
          </div>
        </div>

        {/* Footer Content */}
        <div className="rounded-3xl glass-panel p-6 sm:p-8 border border-white/5 space-y-4">
          <h2 className="text-base font-bold text-white font-mono border-b border-white/5 pb-3">
            Footer Text
          </h2>
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-300">Copyright & Tagline</label>
            <input
              type="text"
              name="footer_text"
              value={settings.footer_text}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-xl glass-input text-white text-xs"
            />
          </div>
        </div>

        {/* Save Bar */}
        <div className="flex justify-end gap-3 pt-4">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-xs font-mono text-dark-950 bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 shadow-glow-green transition-all disabled:opacity-50"
          >
            {saving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Applying Changes...</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>Save All Settings</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* Admin Security: Change Login Password */}
      <form
        onSubmit={handlePasswordChange}
        className="rounded-3xl glass-panel p-6 sm:p-8 border border-emerald-500/20 space-y-6"
      >
        <div className="flex items-center justify-between border-b border-white/5 pb-3">
          <h2 className="text-base font-bold text-white font-mono flex items-center gap-2">
            <Lock className="w-4 h-4 text-emerald-400" />
            <span>Admin Login Security (Change Password)</span>
          </h2>
          <button
            type="button"
            onClick={() => setShowPasswords((prev) => !prev)}
            className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-emerald-400"
          >
            {showPasswords ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>{showPasswords ? 'Hide' : 'Show'}</span>
          </button>
        </div>

        {pwSuccess && (
          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-emerald-400" />
            <span>{pwSuccess}</span>
          </div>
        )}

        {pwError && (
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-400" />
            <span>{pwError}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-300">Current Password</label>
            <input
              type={showPasswords ? 'text' : 'password'}
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Current password"
              className="w-full px-4 py-2.5 rounded-xl glass-input text-white text-xs font-mono"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-300">New Password (min 8 chars)</label>
            <input
              type={showPasswords ? 'text' : 'password'}
              required
              minLength={8}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="New password"
              className="w-full px-4 py-2.5 rounded-xl glass-input text-white text-xs font-mono"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-300">Confirm New Password</label>
            <input
              type={showPasswords ? 'text' : 'password'}
              required
              minLength={8}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm new password"
              className="w-full px-4 py-2.5 rounded-xl glass-input text-white text-xs font-mono"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={pwSaving}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-xs font-mono text-emerald-300 bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 transition-all disabled:opacity-50"
          >
            {pwSaving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Updating Password...</span>
              </>
            ) : (
              <>
                <Lock className="w-3.5 h-3.5" />
                <span>Update Login Password</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
