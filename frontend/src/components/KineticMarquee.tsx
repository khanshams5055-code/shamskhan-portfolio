import React from 'react';

interface KineticMarqueeProps {
  items?: string[];
  reverse?: boolean;
  variant?: 'primary' | 'subtle';
}

const DEFAULT_ITEMS = [
  'Artificial Intelligence',
  'Machine Learning',
  'Computer Vision',
  'Autonomous LLM Agents',
  'FastAPI Architecture',
  'React & TypeScript',
  'PyTorch Systems',
  'Standalone Software',
];

export const KineticMarquee: React.FC<KineticMarqueeProps> = ({
  items = DEFAULT_ITEMS,
  reverse = false,
  variant = 'primary',
}) => {
  const repeated = [...items, ...items];

  return (
    <div
      className={`marquee-wrapper relative overflow-hidden border-y border-slate-900/[0.06] dark:border-white/[0.06] ${
        variant === 'primary'
          ? 'bg-white/80 dark:bg-[#0C1018]/90 py-3.5'
          : 'bg-slate-50/70 dark:bg-white/[0.015] py-3'
      }`}
    >
      <div className="marquee-mask overflow-hidden">
        <div className={reverse ? 'marquee-track-reverse' : 'marquee-track'}>
          {repeated.map((label, idx) => (
            <div
              key={`${label}-${idx}`}
              className="flex items-center gap-6 px-4 whitespace-nowrap"
            >
              <span
                className={`text-xs sm:text-[13px] font-mono uppercase tracking-[0.2em] ${
                  idx % 2 === 0
                    ? 'text-slate-700 dark:text-slate-200 font-semibold'
                    : 'text-[#0D7A68] dark:text-emerald-400 font-medium'
                }`}
              >
                {label}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#8E2D4F]/60 dark:bg-rose-400/60" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
