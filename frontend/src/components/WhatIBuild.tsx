import React from 'react';
import { Bot, Eye, Globe, Terminal } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export const WhatIBuild: React.FC = () => {
  const pillars = [
    {
      num: '01',
      icon: <Bot className="w-5 h-5 text-[#0D7A68] dark:text-emerald-400" />,
      title: 'Autonomous AI & LLM Systems',
      subtitle: 'Multi-agent networks & intelligent reasoning',
      desc: 'Architecting coordinated teams of LLM agents equipped with dynamic tool calling, persistent vector memory (RAG), and self-correcting execution pipelines.',
      tags: ['LangChain', 'Multi-Agent', 'ChromaDB', 'Prompt Engineering'],
    },
    {
      num: '02',
      icon: <Eye className="w-5 h-5 text-[#0D7A68] dark:text-emerald-400" />,
      title: 'Deep Learning & Computer Vision',
      subtitle: 'Real-time detection, segmentation & diagnostics',
      desc: 'Building custom convolutional neural networks and Vision Transformers for medical imaging diagnostics, edge object tracking, and low-latency stream processing.',
      tags: ['PyTorch', 'OpenCV', 'TensorRT', 'Grad-CAM'],
    },
    {
      num: '03',
      icon: <Globe className="w-5 h-5 text-[#0D7A68] dark:text-emerald-400" />,
      title: 'Full-Stack Modern Web Platforms',
      subtitle: 'Scalable APIs & reactive user interfaces',
      desc: 'Developing high-performance digital platforms using FastAPI and React with TypeScript, clean editorial UI systems, and rock-solid relational backends.',
      tags: ['FastAPI', 'React 19', 'TypeScript', 'Tailwind CSS'],
    },
    {
      num: '04',
      icon: <Terminal className="w-5 h-5 text-[#0D7A68] dark:text-emerald-400" />,
      title: 'High-Performance Desktop Software',
      subtitle: 'Local inference engines & developer utilities',
      desc: 'Publishing cross-platform desktop executables, standalone inference tools, and system automation utilities built for Windows, Linux, and macOS.',
      tags: ['PyQt6', 'C++ Bindings', 'Standalone Binaries', 'Multi-threading'],
    },
  ];

  return (
    <section className="py-20 bg-white/60 dark:bg-white/[0.015] border-y border-slate-900/[0.06] dark:border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="space-y-2 max-w-2xl">
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#0D7A68] dark:text-emerald-400">
                02 / CAPABILITIES
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                What I Design &amp; Build
              </h2>
            </div>
            <p className="text-slate-600 dark:text-slate-400 text-sm max-w-md">
              From raw neural weights to clean, dependable, production-ready user experiences.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((pillar, idx) => (
            <ScrollReveal key={pillar.title} delay={idx * 80}>
              <div className="h-full p-7 rounded-2xl editorial-card editorial-card-hover group flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-teal-50 dark:bg-emerald-500/10 border border-[#0F6254]/15 dark:border-emerald-500/25 flex items-center justify-center transition-transform group-hover:scale-105">
                      {pillar.icon}
                    </div>
                    <span className="text-xs font-mono text-slate-400 dark:text-slate-500">
                      {pillar.num}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white group-hover:text-[#0F6254] dark:group-hover:text-emerald-400 transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-[#0D7A68] dark:text-emerald-400 font-mono pt-1">
                      {pillar.subtitle}
                    </p>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-900/[0.06] dark:border-white/[0.06]">
                  {pillar.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-xs font-mono rounded-lg bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-900/5 dark:border-white/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
