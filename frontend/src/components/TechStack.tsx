import React, { useState } from 'react';
import { ScrollReveal } from './ScrollReveal';

interface TechItem {
  name: string;
  category: 'ai' | 'backend' | 'frontend' | 'tools';
  proficiency: string;
  desc: string;
}

const TECH_DATA: TechItem[] = [
  { name: 'Python', category: 'ai', proficiency: 'Advanced', desc: 'Core language for ML research, automation, and backend architectures.' },
  { name: 'PyTorch', category: 'ai', proficiency: 'Advanced', desc: 'Deep learning tensors, custom CNN/ViT architectures, and training loops.' },
  { name: 'TensorFlow / Keras', category: 'ai', proficiency: 'Proficient', desc: 'Production neural model design and quantization.' },
  { name: 'LangChain & Agentic AI', category: 'ai', proficiency: 'Advanced', desc: 'Autonomous LLM agent orchestration, memory vectors, and function calling.' },
  { name: 'OpenCV & Computer Vision', category: 'ai', proficiency: 'Advanced', desc: 'Image segmentation, feature detection, and real-time webcam inference.' },
  { name: 'Scikit-Learn', category: 'ai', proficiency: 'Proficient', desc: 'Classical predictive algorithms, clustering, regression, and data preprocessing.' },
  { name: 'FastAPI', category: 'backend', proficiency: 'Advanced', desc: 'Asynchronous high-throughput REST APIs with Pydantic validation.' },
  { name: 'PostgreSQL', category: 'backend', proficiency: 'Proficient', desc: 'Relational data modeling, indexing, and complex SQL queries.' },
  { name: 'SQLAlchemy & Alembic', category: 'backend', proficiency: 'Advanced', desc: 'ORM database schema management and migration workflows.' },
  { name: 'REST APIs & WebSockets', category: 'backend', proficiency: 'Advanced', desc: 'Real-time bidirectional telemetry streaming and client communication.' },
  { name: 'React 19', category: 'frontend', proficiency: 'Advanced', desc: 'Component architectures, custom hooks, and modern reactive states.' },
  { name: 'TypeScript', category: 'frontend', proficiency: 'Advanced', desc: 'End-to-end type safety, interfaces, and maintainable large codebases.' },
  { name: 'Tailwind CSS', category: 'frontend', proficiency: 'Advanced', desc: 'Editorial UI systems, clean layouts, and adaptive light/dark themes.' },
  { name: 'Vite', category: 'frontend', proficiency: 'Advanced', desc: 'Lightning-fast HMR and optimized production bundle building.' },
  { name: 'Docker', category: 'tools', proficiency: 'Proficient', desc: 'Multi-stage containerization for reproducible model environments.' },
  { name: 'Git & GitHub Actions', category: 'tools', proficiency: 'Advanced', desc: 'Version control, automated CI/CD pipelines, and releases.' },
  { name: 'Linux / Bash', category: 'tools', proficiency: 'Proficient', desc: 'Server deployment, scripting, shell pipelines, and daemon management.' },
  { name: 'ChromaDB / FAISS', category: 'tools', proficiency: 'Proficient', desc: 'High-dimensional vector embedding indices for RAG architectures.' },
];

export const TechStack: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'ai' | 'backend' | 'frontend' | 'tools'>('all');

  const filtered = activeTab === 'all' ? TECH_DATA : TECH_DATA.filter((t) => t.category === activeTab);

  const tabs = [
    { id: 'all', label: 'All Technologies' },
    { id: 'ai', label: 'AI & ML' },
    { id: 'backend', label: 'Backend' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'tools', label: 'DevOps & Tools' },
  ];

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#0D7A68] dark:text-emerald-400">
              04 / ENGINEERING STACK
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Technologies &amp; Frameworks
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
              Engineered with a focus on low-latency performance, model accuracy, and maintainable architecture.
            </p>
          </div>
        </ScrollReveal>

        {/* Category Tabs */}
        <ScrollReveal delay={80}>
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-xl text-xs font-mono transition-all ${
                  activeTab === tab.id
                    ? 'bg-[#0F6254] text-white dark:bg-emerald-500 dark:text-slate-950 font-semibold shadow-sm'
                    : 'bg-white dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-900/10 dark:border-white/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Tech Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item, idx) => (
            <ScrollReveal key={item.name} delay={(idx % 6) * 45}>
              <div className="h-full p-5 rounded-2xl editorial-card editorial-card-hover group flex flex-col justify-between space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-bold text-slate-900 dark:text-white group-hover:text-[#0F6254] dark:group-hover:text-emerald-400 transition-colors">
                    {item.name}
                  </span>
                  <span className="px-2 py-0.5 text-[10px] font-mono rounded-md bg-teal-50 dark:bg-emerald-500/10 text-[#0F6254] dark:text-emerald-400 border border-[#0F6254]/15 dark:border-emerald-500/20">
                    {item.proficiency}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
