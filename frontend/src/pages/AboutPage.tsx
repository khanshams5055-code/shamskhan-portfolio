import React, { useEffect, useState } from 'react';
import {
  GraduationCap, Target, Compass,
  Mail, Download, Code2, ArrowRight
} from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon, InstagramIcon, WhatsAppIcon } from '../components/SocialIcons';
import { ProfileShowcaseCard } from '../components/ProfileShowcaseCard';
import { SiteSettings } from '../types';
import { settingsApi, analyticsApi } from '../services/api';
import { Link } from 'react-router-dom';

export const AboutPage: React.FC = () => {
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  useEffect(() => {
    analyticsApi.trackView('/about');

    const loadSettings = async () => {
      try {
        const data = await settingsApi.getSettings();
        setSettings(data);
      } catch (err) {
        console.error('Failed to load settings', err);
      }
    };

    loadSettings();
  }, []);

  return (
    <div>
      {/* Editorial Header Profile Band */}
      <div className="pt-32 pb-16 hero-editorial-mesh border-b border-slate-900/[0.06] dark:border-white/[0.06]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
            {/* Profile Card (shows uploaded photo if added in Admin, otherwise clean monogram studio card) */}
            <div className="md:col-span-5 flex justify-center">
              <ProfileShowcaseCard settings={settings} size="lg" />
            </div>

            {/* Bio & Intro */}
            <div className="md:col-span-7 space-y-5">
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#0D7A68] dark:text-emerald-400">
                ABOUT &amp; BACKGROUND
              </p>

              <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                I&apos;m{' '}
                <span className="text-[#0D7A68] dark:text-emerald-400">
                  {settings?.website_title || 'Shams Khan'}
                </span>
                .
              </h1>

              <p className="text-slate-500 dark:text-slate-400 font-mono text-xs sm:text-sm">
                {settings?.professional_title || 'B.Sc. Artificial Intelligence & ML | AI & Software Developer'}
              </p>

              <p className="text-slate-700 dark:text-slate-300 text-base leading-relaxed">
                {settings?.about_intro ||
                  'B.Sc. in Artificial Intelligence and Machine Learning. I specialize in neural networks, computer vision, autonomous agent orchestration, and full-stack software development.'}
              </p>

              {/* Socials & Resume */}
              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                {settings?.github_url && (
                  <a
                    href={settings.github_url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-xl bg-white/80 dark:bg-white/5 border border-slate-900/10 dark:border-white/10 hover:border-[#0F6254]/40 text-slate-600 dark:text-slate-300 hover:text-[#0F6254] dark:hover:text-emerald-400 transition-colors"
                    title="GitHub"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                )}
                {settings?.linkedin_url && (
                  <a
                    href={settings.linkedin_url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-xl bg-white/80 dark:bg-white/5 border border-slate-900/10 dark:border-white/10 hover:border-[#0F6254]/40 text-slate-600 dark:text-slate-300 hover:text-[#0F6254] dark:hover:text-emerald-400 transition-colors"
                    title="LinkedIn"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                  </a>
                )}
                {settings?.twitter_url && (
                  <a
                    href={settings.twitter_url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-xl bg-white/80 dark:bg-white/5 border border-slate-900/10 dark:border-white/10 hover:border-[#0F6254]/40 text-slate-600 dark:text-slate-300 hover:text-[#0F6254] dark:hover:text-emerald-400 transition-colors"
                    title="Twitter"
                  >
                    <TwitterIcon className="w-4 h-4" />
                  </a>
                )}
                {settings?.instagram_url && (
                  <a
                    href={settings.instagram_url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-xl bg-white/80 dark:bg-white/5 border border-slate-900/10 dark:border-white/10 hover:border-[#0F6254]/40 text-slate-600 dark:text-slate-300 hover:text-[#0F6254] dark:hover:text-emerald-400 transition-colors"
                    title="Instagram"
                  >
                    <InstagramIcon className="w-4 h-4" />
                  </a>
                )}
                {settings?.whatsapp_number && (
                  <a
                    href={`https://wa.me/${settings.whatsapp_number.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-xl bg-white/80 dark:bg-white/5 border border-slate-900/10 dark:border-white/10 hover:border-[#0F6254]/40 text-slate-600 dark:text-slate-300 hover:text-[#0F6254] dark:hover:text-emerald-400 transition-colors"
                    title="WhatsApp"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                  </a>
                )}
                {settings?.contact_email && (
                  <a
                    href={`mailto:${settings.contact_email}`}
                    className="p-2.5 rounded-xl bg-white/80 dark:bg-white/5 border border-slate-900/10 dark:border-white/10 hover:border-[#0F6254]/40 text-slate-600 dark:text-slate-300 hover:text-[#0F6254] dark:hover:text-emerald-400 transition-colors"
                    title="Email"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                )}
                {settings?.resume_url && (
                  <a
                    href={settings.resume_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-semibold text-white bg-[#0F6254] hover:bg-[#0B4D42] dark:bg-emerald-500 dark:text-slate-950 transition-all ml-auto"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download CV</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Cards: Education, Journey, Goals */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl editorial-card editorial-card-hover space-y-4">
            <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-emerald-500/10 border border-[#0F6254]/15 dark:border-emerald-500/20 flex items-center justify-center text-[#0D7A68] dark:text-emerald-400">
              <GraduationCap className="w-5 h-5" />
            </div>
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Academic Foundation
            </h3>
            <p className="text-xs font-mono text-[#0D7A68] dark:text-emerald-400">
              {settings?.education || 'B.Sc. in Artificial Intelligence & Machine Learning'}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Rigorous focus on calculus, linear algebra, algorithmic complexity, neural computation, and automated decision theory.
            </p>
          </div>

          <div className="p-6 rounded-2xl editorial-card editorial-card-hover space-y-4">
            <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-emerald-500/10 border border-[#0F6254]/15 dark:border-emerald-500/20 flex items-center justify-center text-[#0D7A68] dark:text-emerald-400">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              My Journey
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {settings?.about_journey ||
                'Started with building mathematical algorithms in Python. Rapidly progressed to crafting custom convolutional neural networks, multi-agent LLM systems, and high-performance full-stack web platforms.'}
            </p>
          </div>

          <div className="p-6 rounded-2xl editorial-card editorial-card-hover space-y-4">
            <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-emerald-500/10 border border-[#0F6254]/15 dark:border-emerald-500/20 flex items-center justify-center text-[#0D7A68] dark:text-emerald-400">
              <Target className="w-5 h-5" />
            </div>
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              My Goals
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {settings?.about_goals ||
                'To bridge theoretical research with industrial-scale software engineering, creating autonomous AI tools that solve pressing real-world challenges.'}
            </p>
          </div>
        </div>

        {/* Skills Showcase */}
        <div className="p-8 rounded-3xl editorial-card space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Code2 className="w-5 h-5 text-[#0D7A68] dark:text-emerald-400" />
              <span>Technical Skills &amp; Tools</span>
            </h2>
            <span className="text-xs font-mono text-[#0D7A68] dark:text-emerald-400">
              Continuously Expanding
            </span>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {(settings?.skills || [
              'Python', 'PyTorch', 'TensorFlow', 'FastAPI', 'React', 'TypeScript',
              'LangChain', 'OpenCV', 'Scikit-Learn', 'Docker', 'PostgreSQL', 'Tailwind CSS'
            ]).map((skill) => (
              <span
                key={skill}
                className="px-3.5 py-1.5 text-xs font-mono rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-900/10 dark:border-white/10 text-slate-700 dark:text-slate-200 flex items-center gap-2 hover:border-[#0F6254]/40 transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#0D7A68] dark:bg-emerald-400" />
                <span>{skill}</span>
              </span>
            ))}
          </div>
        </div>

        {/* CTA Box */}
        <div className="p-8 sm:p-10 rounded-3xl editorial-card flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Interested in working together?
            </h3>
            <p className="text-slate-600 dark:text-slate-300 text-sm mt-1">
              Available for full-time engineering roles, AI research collaborations, and select product builds.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-white bg-[#0F6254] hover:bg-[#0B4D42] dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-slate-950 shadow-sm transition-all flex-shrink-0"
          >
            <span>Get in Touch</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
