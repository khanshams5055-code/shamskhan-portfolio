import React from 'react';
import { Cpu, Sparkles, Code2, Layers } from 'lucide-react';
import { SiteSettings } from '../types';

interface ProfileShowcaseCardProps {
  settings?: SiteSettings | null;
  size?: 'md' | 'lg';
}

export const ProfileShowcaseCard: React.FC<ProfileShowcaseCardProps> = ({
  settings,
  size = 'md',
}) => {
  const customImage = settings?.profile_image_url?.trim();
  const dimensions = size === 'lg' ? 'w-64 h-64 sm:w-80 sm:h-80' : 'w-64 h-64 sm:w-72 sm:h-72';

  if (customImage) {
    return (
      <div
        className={`relative ${dimensions} rounded-3xl overflow-hidden border border-slate-900/10 dark:border-white/15 shadow-editorial bg-white dark:bg-[#111622]`}
      >
        <img
          src={customImage}
          alt={settings?.website_title || 'Shams Khan'}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 text-center">
          <div className="text-sm font-display font-bold text-white">
            {settings?.website_title || 'Shams Khan'}
          </div>
          <div className="text-xs text-emerald-300 font-mono">AI &amp; ML Developer</div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative ${dimensions} rounded-3xl overflow-hidden border border-slate-900/10 dark:border-white/15 shadow-editorial hero-editorial-mesh p-6 flex flex-col justify-between`}
    >
      {/* Top Studio Header */}
      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>VERIFIED PROFILE</span>
        </span>
        <Cpu className="w-3.5 h-3.5 text-[#0D7A68] dark:text-emerald-400" />
      </div>

      {/* Center Monogram Emblem */}
      <div className="flex flex-col items-center text-center space-y-3 my-auto">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-rose-500 via-fuchsia-600 to-amber-500 flex items-center justify-center shadow-md">
          <span className="text-white font-display font-extrabold text-3xl tracking-tight">
            S.
          </span>
        </div>
        <div>
          <div className="font-display font-extrabold text-xl text-slate-900 dark:text-white tracking-tight">
            {settings?.website_title || 'Shams Khan'}
          </div>
          <div className="text-xs font-mono text-[#0D7A68] dark:text-emerald-400 mt-0.5">
            AI &amp; Software Developer
          </div>
        </div>
      </div>

      {/* Bottom Capabilities Chips */}
      <div className="pt-3 border-t border-slate-900/[0.08] dark:border-white/[0.08] flex items-center justify-between gap-2 text-[10px] font-mono text-slate-600 dark:text-slate-300">
        <span className="inline-flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-[#0D7A68] dark:text-emerald-400" />
          <span>AI / ML</span>
        </span>
        <span className="inline-flex items-center gap-1">
          <Code2 className="w-3 h-3 text-[#0D7A68] dark:text-emerald-400" />
          <span>FastAPI</span>
        </span>
        <span className="inline-flex items-center gap-1">
          <Layers className="w-3 h-3 text-[#0D7A68] dark:text-emerald-400" />
          <span>Full-Stack</span>
        </span>
      </div>
    </div>
  );
};
