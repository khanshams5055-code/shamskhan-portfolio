import React, { useState, useEffect } from 'react';
import { Mail, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon, InstagramIcon, WhatsAppIcon } from '../components/SocialIcons';
import { ContactForm } from '../components/ContactForm';
import { SiteSettings } from '../types';
import { settingsApi, analyticsApi } from '../services/api';

export const ContactPage: React.FC = () => {
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  useEffect(() => {
    analyticsApi.trackView('/contact');

    const loadSettings = async () => {
      try {
        const data = await settingsApi.getSettings();
        setSettings(data);
      } catch (err) {
        console.error('Failed to load contact settings', err);
      }
    };

    loadSettings();
  }, []);

  return (
    <div>
      {/* Header Band */}
      <div className="pt-32 pb-12 hero-editorial-mesh border-b border-slate-900/[0.06] dark:border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#0D7A68] dark:text-emerald-400">
            GET IN TOUCH
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Let&apos;s Build Something Exceptional
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-base max-w-2xl mx-auto">
            Have an AI application to build, software to deploy, or a career opportunity? Drop a message below and I will respond promptly.
          </p>
        </div>
      </div>

      <div className="py-12 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Contact Info & Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl editorial-card p-6 sm:p-8 space-y-6">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#0D7A68] dark:text-emerald-400" />
                <span>Contact Channels</span>
              </h3>

              <div className="space-y-4">
                {settings?.contact_email && (
                  <a
                    href={`mailto:${settings.contact_email}`}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-900/[0.07] dark:border-white/[0.08] hover:border-[#0F6254]/30 transition-all group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-emerald-500/10 border border-[#0F6254]/15 dark:border-emerald-500/20 flex items-center justify-center text-[#0D7A68] dark:text-emerald-400 flex-shrink-0 group-hover:scale-105 transition-transform">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="overflow-hidden">
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">DIRECT EMAIL</div>
                      <div className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-[#0F6254] dark:group-hover:text-emerald-400 transition-colors truncate">
                        {settings.contact_email}
                      </div>
                    </div>
                  </a>
                )}

                {settings?.whatsapp_number && (
                  <a
                    href={`https://wa.me/${settings.whatsapp_number.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-4 p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-500/10 border border-emerald-500/20 hover:border-[#0F6254]/40 transition-all group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center text-[#0D7A68] dark:text-emerald-400 flex-shrink-0 group-hover:scale-105 transition-transform">
                      <WhatsAppIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">WHATSAPP CHAT / CALL</div>
                      <div className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-[#0F6254] dark:group-hover:text-emerald-400 transition-colors">
                        {settings.whatsapp_number}
                      </div>
                    </div>
                  </a>
                )}

                {settings?.instagram_url && (
                  <a
                    href={settings.instagram_url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-900/[0.07] dark:border-white/[0.08] hover:border-[#0F6254]/30 transition-all group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-emerald-500/10 border border-[#0F6254]/15 dark:border-emerald-500/20 flex items-center justify-center text-[#0D7A68] dark:text-emerald-400 flex-shrink-0 group-hover:scale-105 transition-transform">
                      <InstagramIcon className="w-5 h-5" />
                    </div>
                    <div className="overflow-hidden">
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">INSTAGRAM DM</div>
                      <div className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-[#0F6254] dark:group-hover:text-emerald-400 transition-colors truncate">
                        {settings.instagram_url.replace(/^https?:\/\/(www\.)?/, '')}
                      </div>
                    </div>
                  </a>
                )}

                <div className="p-4 rounded-2xl bg-teal-50/70 dark:bg-emerald-500/10 border border-[#0F6254]/15 dark:border-emerald-500/20 space-y-1 text-xs">
                  <div className="flex items-center gap-2 font-mono text-[#0F6254] dark:text-emerald-400 font-semibold">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>CURRENT AVAILABILITY</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 pt-1">
                    Open for AI Engineering Roles, Research Inquiries, and High-Impact Software Collaborations.
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-900/[0.06] dark:border-white/[0.06] space-y-3">
                <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">CONNECT ON SOCIAL MEDIA</div>
                <div className="flex items-center gap-2">
                  {settings?.github_url && (
                    <a
                      href={settings.github_url}
                      target="_blank"
                      rel="noreferrer"
                      className="p-3 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-900/5 dark:border-white/10 hover:border-[#0F6254]/30 text-slate-600 dark:text-slate-300 hover:text-[#0F6254] dark:hover:text-emerald-400 transition-colors"
                      title="GitHub"
                    >
                      <GithubIcon className="w-5 h-5" />
                    </a>
                  )}
                  {settings?.linkedin_url && (
                    <a
                      href={settings.linkedin_url}
                      target="_blank"
                      rel="noreferrer"
                      className="p-3 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-900/5 dark:border-white/10 hover:border-[#0F6254]/30 text-slate-600 dark:text-slate-300 hover:text-[#0F6254] dark:hover:text-emerald-400 transition-colors"
                      title="LinkedIn"
                    >
                      <LinkedinIcon className="w-5 h-5" />
                    </a>
                  )}
                  {settings?.twitter_url && (
                    <a
                      href={settings.twitter_url}
                      target="_blank"
                      rel="noreferrer"
                      className="p-3 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-900/5 dark:border-white/10 hover:border-[#0F6254]/30 text-slate-600 dark:text-slate-300 hover:text-[#0F6254] dark:hover:text-emerald-400 transition-colors"
                      title="Twitter"
                    >
                      <TwitterIcon className="w-5 h-5" />
                    </a>
                  )}
                  {settings?.instagram_url && (
                    <a
                      href={settings.instagram_url}
                      target="_blank"
                      rel="noreferrer"
                      className="p-3 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-900/5 dark:border-white/10 hover:border-[#0F6254]/30 text-slate-600 dark:text-slate-300 hover:text-[#0F6254] dark:hover:text-emerald-400 transition-colors"
                      title="Instagram"
                    >
                      <InstagramIcon className="w-5 h-5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Working Contact Form + AI Intake Banner */}
          <div className="lg:col-span-7 space-y-5">
            <div className="rounded-2xl editorial-card p-5 border border-[#0F6254]/20 dark:border-emerald-500/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#0D7A68] dark:text-emerald-400 font-semibold">
                  AI PROJECT CONCIERGE
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-200 font-medium">
                  Want help scoping your idea? Answer 5 quick AI-guided questions with examples.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  window.dispatchEvent(new CustomEvent('open-shams-ai', { detail: { mode: 'intake' } }))
                }
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-[#0F6254] hover:bg-[#0B4D42] dark:bg-emerald-500 dark:text-slate-950 transition-all flex-shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Fill via AI Chat</span>
              </button>
            </div>

            <div className="rounded-3xl editorial-card p-6 sm:p-10">
              <div className="mb-6">
                <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Send a Direct Message
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Your message is stored securely in the administrative inbox and delivered immediately.
                </p>
              </div>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
