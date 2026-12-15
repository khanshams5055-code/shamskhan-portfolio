import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Shield, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon, InstagramIcon, WhatsAppIcon } from './SocialIcons';
import { SiteSettings } from '../types';

interface FooterProps {
  settings?: SiteSettings | null;
}

export const Footer: React.FC<FooterProps> = ({ settings }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-slate-900/[0.07] dark:border-white/[0.07] bg-white/80 dark:bg-[#090C12]/90 backdrop-blur-md pt-16 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-900/[0.06] dark:border-white/[0.06]">
          {/* Brand info */}
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-rose-500 via-fuchsia-600 to-amber-500 flex items-center justify-center shadow-sm">
                <span className="text-white font-display font-extrabold text-base tracking-tight">
                  S.
                </span>
              </div>
              <span className="font-display font-bold tracking-tight text-lg text-slate-900 dark:text-white">
                {settings?.website_title || 'Shams Khan'}
                <span className="text-[#0F6254] dark:text-emerald-400">.</span>
              </span>
            </Link>
            <p className="text-slate-600 dark:text-slate-400 text-sm max-w-sm leading-relaxed">
              {settings?.hero_subheading ||
                'Exploring AI, developing software, and creating digital solutions that make a difference.'}
            </p>
            <div className="flex items-center gap-2.5 pt-2">
              {settings?.github_url && (
                <a
                  href={settings.github_url}
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-900/5 dark:border-white/10 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-[#0F6254] dark:hover:text-emerald-400 hover:border-[#0F6254]/30 transition-colors"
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
                  className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-900/5 dark:border-white/10 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-[#0F6254] dark:hover:text-emerald-400 hover:border-[#0F6254]/30 transition-colors"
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
                  className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-900/5 dark:border-white/10 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-[#0F6254] dark:hover:text-emerald-400 hover:border-[#0F6254]/30 transition-colors"
                  title="Twitter / X"
                >
                  <TwitterIcon className="w-4 h-4" />
                </a>
              )}
              {settings?.instagram_url && (
                <a
                  href={settings.instagram_url}
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-900/5 dark:border-white/10 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-[#0F6254] dark:hover:text-emerald-400 hover:border-[#0F6254]/30 transition-colors"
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
                  className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-900/5 dark:border-white/10 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-[#0F6254] dark:hover:text-emerald-400 hover:border-[#0F6254]/30 transition-colors"
                  title="WhatsApp"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                </a>
              )}
              {settings?.contact_email && (
                <a
                  href={`mailto:${settings.contact_email}`}
                  className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-900/5 dark:border-white/10 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-[#0F6254] dark:hover:text-emerald-400 hover:border-[#0F6254]/30 transition-colors"
                  title="Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-[0.16em] font-mono">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/projects" className="text-slate-600 dark:text-slate-300 hover:text-[#0F6254] dark:hover:text-emerald-400 transition-colors inline-flex items-center gap-1">
                  <span>AI & ML Projects</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-50" />
                </Link>
              </li>
              <li>
                <Link to="/software" className="text-slate-600 dark:text-slate-300 hover:text-[#0F6254] dark:hover:text-emerald-400 transition-colors inline-flex items-center gap-1">
                  <span>Software Hub</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-50" />
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-600 dark:text-slate-300 hover:text-[#0F6254] dark:hover:text-emerald-400 transition-colors">
                  About & Journey
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-600 dark:text-slate-300 hover:text-[#0F6254] dark:hover:text-emerald-400 transition-colors">
                  Contact & Collaborate
                </Link>
              </li>
            </ul>
          </div>

          {/* Technology Domains */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-[0.16em] font-mono">
              Focus Areas
            </h4>
            <div className="flex flex-wrap gap-2">
              {[
                'Artificial Intelligence',
                'Computer Vision',
                'LLM Agents',
                'FastAPI',
                'PyTorch',
                'React & TS',
                'Desktop Software',
                'PostgreSQL',
              ].map((spec) => (
                <span
                  key={spec}
                  className="px-2.5 py-1 text-xs rounded-lg bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-900/5 dark:border-white/10 font-mono"
                >
                  {spec}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 dark:text-slate-400 gap-4">
          <p>{settings?.footer_text || `© ${currentYear} Shams Khan. All rights reserved.`}</p>

          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Open for AI & Software Engineering opportunities</span>
            </span>
            <Link
              to="/admin/login"
              className="text-slate-400 hover:text-[#0F6254] dark:hover:text-emerald-400 transition-colors flex items-center gap-1"
              title="Admin Panel Login"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Admin</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
