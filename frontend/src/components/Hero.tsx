import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, ArrowUpRight, Sparkles, Code2, Cpu, Terminal, Download
} from 'lucide-react';
import { SiteSettings } from '../types';

interface HeroProps {
  settings?: SiteSettings | null;
}

const ROTATING_SPECIALTIES = [
  'AI & Software Developer.',
  'Neural Systems Builder.',
  'Full-Stack AI Architect.',
  'Intelligent Tool Maker.',
];

const PROCESS_STAGES = [
  {
    id: 'idea',
    label: 'IDEA',
    summary: 'Framing the problem, dataset, and real-world user workflow.',
  },
  {
    id: 'build',
    label: 'BUILD',
    summary: 'Training neural models, FastAPI endpoints, and reactive UIs.',
  },
  {
    id: 'refine',
    label: 'REFINE',
    summary: 'Profiling latency, hardening security, and shipping polish.',
  },
] as const;

const BUILD_PILLARS = [
  {
    num: '01',
    icon: <Sparkles className="w-4 h-4 text-[#0D7A68] dark:text-emerald-400" />,
    title: 'Artificial intelligence',
    subtitle: 'Thoughtful tools. Useful interactions.',
    stack: ['PyTorch', 'LangChain', 'OpenCV', 'RAG'],
    to: '/projects',
  },
  {
    num: '02',
    icon: <Code2 className="w-4 h-4 text-[#0D7A68] dark:text-emerald-400" />,
    title: 'Backend systems',
    subtitle: 'The foundations behind the experience.',
    stack: ['FastAPI', 'PostgreSQL', 'JWT Auth', 'WebSockets'],
    to: '/projects',
  },
  {
    num: '03',
    icon: <Terminal className="w-4 h-4 text-[#0D7A68] dark:text-emerald-400" />,
    title: 'Software & tools',
    subtitle: 'Curiosity, translated into shipped code.',
    stack: ['React 19', 'TypeScript', 'Desktop CLI', 'Docker'],
    to: '/software',
  },
];

export const Hero: React.FC<HeroProps> = ({ settings }) => {
  const [activeStage, setActiveStage] = useState<'idea' | 'build' | 'refine'>('build');
  const [activePillar, setActivePillar] = useState<string>('01');
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROTATING_SPECIALTIES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const currentStage = PROCESS_STAGES.find((s) => s.id === activeStage)!;

  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden hero-editorial-mesh">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Intro with Staggered Entrance */}
          <div className="lg:col-span-6 space-y-6">
            <div
              className="animate-hero-in inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/85 dark:bg-white/5 backdrop-blur-md border border-slate-900/10 dark:border-white/10 shadow-xs text-[13px] font-medium text-slate-700 dark:text-slate-200"
              style={{ animationDelay: '0ms' }}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-600 dark:bg-emerald-400 animate-pulse" />
              <span>Open for AI projects &amp; collaboration</span>
            </div>

            <p
              className="animate-hero-in text-[11px] font-mono uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400 pt-1"
              style={{ animationDelay: '90ms' }}
            >
              {settings?.professional_title
                ? settings.professional_title.toUpperCase()
                : 'AI ENGINEER. BUILDER. PROBLEM SOLVER.'}
            </p>

            {/* Editorial Display Title with Animated Kinetic Role Line */}
            <div className="animate-hero-in space-y-2" style={{ animationDelay: '160ms' }}>
              <h1 className="font-display font-extrabold tracking-tight leading-[1.04]">
                <span className="block text-4xl sm:text-5xl lg:text-[3.75rem] text-slate-900 dark:text-white">
                  {settings?.website_title || 'Shams Khan'}
                </span>
                <span
                  key={roleIndex}
                  className="animate-word-swap block text-4xl sm:text-5xl lg:text-[3.35rem] text-[#0D7A68] dark:text-emerald-400 mt-1"
                >
                  {ROTATING_SPECIALTIES[roleIndex]}
                </span>
              </h1>
            </div>

            <p
              className="animate-hero-in text-[16px] sm:text-[17px] text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl font-normal"
              style={{ animationDelay: '240ms' }}
            >
              {settings?.hero_description ||
                'I build polished AI products, real-time applications, backend systems, and standalone software — focused on clean architecture, useful features, and production-ready execution.'}
            </p>

            {/* Primary & Secondary CTAs */}
            <div
              className="animate-hero-in flex flex-wrap items-center gap-3.5 pt-2"
              style={{ animationDelay: '320ms' }}
            >
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-[14px] font-semibold text-white bg-[#0F6254] hover:bg-[#0B4D42] dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-slate-950 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>View projects</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                type="button"
                onClick={() =>
                  window.dispatchEvent(new CustomEvent('open-shams-ai', { detail: { mode: 'intake' } }))
                }
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-[14px] font-semibold text-slate-800 dark:text-slate-100 bg-white/80 dark:bg-white/5 hover:bg-white dark:hover:bg-white/10 border border-slate-900/12 dark:border-white/15 transition-all duration-200 hover:-translate-y-0.5"
              >
                <Sparkles className="w-4 h-4 text-[#0D7A68] dark:text-emerald-400" />
                <span>Start Project via AI</span>
              </button>

              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 px-4 py-3.5 rounded-xl text-[14px] font-medium text-slate-600 dark:text-slate-300 hover:text-[#0F6254] dark:hover:text-emerald-400 transition-colors"
              >
                <span>Contact</span>
              </Link>

              {settings?.resume_url && (
                <a
                  href={settings.resume_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-3 rounded-xl text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:text-[#0F6254] dark:hover:text-emerald-400 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Resume</span>
                </a>
              )}
            </div>

            {/* Subtle Proof Strip */}
            <div
              className="animate-hero-in pt-5 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-slate-900/[0.08] dark:border-white/[0.08] text-xs"
              style={{ animationDelay: '400ms' }}
            >
              <div className="flex items-center gap-2">
                <span className="font-display font-bold text-base text-slate-900 dark:text-white">4+</span>
                <span className="text-slate-500 dark:text-slate-400 font-mono uppercase tracking-wider text-[11px]">
                  Years Coding
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-display font-bold text-base text-[#0D7A68] dark:text-emerald-400">10+</span>
                <span className="text-slate-500 dark:text-slate-400 font-mono uppercase tracking-wider text-[11px]">
                  Shipped Builds
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-display font-bold text-base text-slate-900 dark:text-white">2026</span>
                <span className="text-slate-500 dark:text-slate-400 font-mono uppercase tracking-wider text-[11px]">
                  B.Sc. AI &amp; ML
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive "THE BUILD DESK" Studio Card */}
          <div className="lg:col-span-6 animate-hero-in" style={{ animationDelay: '220ms' }}>
            <div className="rounded-3xl editorial-card p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-2">
                  <Cpu className="w-3.5 h-3.5 text-[#0D7A68] dark:text-emerald-400" />
                  <span>THE BUILD DESK</span>
                </span>
                <span>01 / ENGINEERING</span>
              </div>

              <div className="space-y-2">
                <h2 className="font-display font-extrabold text-3xl sm:text-[2.4rem] leading-[1.08] tracking-tight">
                  <span className="text-[#0D7A68] dark:text-emerald-400">Ideas, meet</span>
                  <br />
                  <span className="text-[#8E2D4F] dark:text-rose-400">execution.</span>
                </h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  A little logic. A lot of possibility.
                </p>
              </div>

              {/* Interactive Workflow Stepper */}
              <div className="space-y-2.5 pt-1">
                <div className="flex items-center justify-between border-b border-slate-900/[0.07] dark:border-white/[0.08] pb-3">
                  {PROCESS_STAGES.map((stage, idx) => {
                    const active = activeStage === stage.id;
                    return (
                      <React.Fragment key={stage.id}>
                        <button
                          type="button"
                          onClick={() => setActiveStage(stage.id)}
                          className={`text-[11px] font-mono tracking-[0.16em] uppercase px-2.5 py-1 rounded-lg transition-all ${
                            active
                              ? 'bg-[#0F6254]/10 dark:bg-emerald-500/15 text-[#0F6254] dark:text-emerald-300 font-semibold'
                              : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                          }`}
                        >
                          {stage.label}
                        </button>
                        {idx < PROCESS_STAGES.length - 1 && (
                          <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 flex-shrink-0" />
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
                <p
                  key={currentStage.id}
                  className="animate-word-swap text-xs text-slate-600 dark:text-slate-300 font-mono"
                >
                  <span className="text-[#0D7A68] dark:text-emerald-400 font-semibold mr-1.5">
                    [{currentStage.label}]
                  </span>
                  {currentStage.summary}
                </p>
              </div>

              {/* 3 Interactive Capability Cards */}
              <div className="space-y-3">
                {BUILD_PILLARS.map((item) => {
                  const selected = activePillar === item.num;
                  return (
                    <div
                      key={item.num}
                      onMouseEnter={() => setActivePillar(item.num)}
                      onClick={() => setActivePillar(item.num)}
                      className={`group rounded-2xl border p-4 transition-all duration-200 cursor-pointer ${
                        selected
                          ? 'bg-slate-50/90 dark:bg-white/[0.05] border-[#0F6254]/30 dark:border-emerald-500/35 shadow-xs'
                          : 'bg-white/70 dark:bg-white/[0.02] border-slate-900/[0.07] dark:border-white/[0.07] hover:border-slate-900/15 dark:hover:border-white/15'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3.5">
                          <div className="w-10 h-10 rounded-xl bg-slate-100/90 dark:bg-white/5 border border-slate-900/[0.07] dark:border-white/10 flex items-center justify-center flex-shrink-0">
                            {item.icon}
                          </div>
                          <div>
                            <h3 className="text-[15px] font-semibold text-slate-900 dark:text-white">
                              {item.title}
                            </h3>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                              {item.subtitle}
                            </p>
                          </div>
                        </div>
                        <span className="text-xs font-mono text-slate-400 dark:text-slate-500 flex-shrink-0">
                          {item.num}
                        </span>
                      </div>

                      {selected && (
                        <div className="mt-3 pt-3 border-t border-slate-900/[0.06] dark:border-white/[0.06] flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap gap-1.5">
                            {item.stack.map((tag) => (
                              <span
                                key={tag}
                                className="px-2 py-0.5 text-[11px] font-mono rounded-md bg-white dark:bg-white/5 text-slate-600 dark:text-slate-300 border border-slate-900/10 dark:border-white/10"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                          <Link
                            to={item.to}
                            className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-[#0F6254] dark:text-emerald-400 hover:underline"
                          >
                            <span>Explore</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </Link>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
