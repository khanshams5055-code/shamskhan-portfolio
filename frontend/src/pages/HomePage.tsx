import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Hero } from '../components/Hero';
import { KineticMarquee } from '../components/KineticMarquee';
import { ScrollReveal } from '../components/ScrollReveal';
import { ProjectCard } from '../components/ProjectCard';
import { ProfileShowcaseCard } from '../components/ProfileShowcaseCard';
import { WhatIBuild } from '../components/WhatIBuild';
import { TechStack } from '../components/TechStack';
import { ContactForm } from '../components/ContactForm';
import { Project, SiteSettings } from '../types';
import { projectsApi, settingsApi, analyticsApi } from '../services/api';

export const HomePage: React.FC = () => {
  const [featuredProjects, setFeaturedProjects] = useState<Project[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    analyticsApi.trackView('/');

    const loadData = async () => {
      try {
        const [projects, siteSettings] = await Promise.all([
          projectsApi.getFeaturedProjects(4),
          settingsApi.getSettings(),
        ]);
        setFeaturedProjects(projects);
        setSettings(siteSettings);
      } catch (err) {
        console.error('Failed to load home data', err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <Hero settings={settings} />

      {/* Continuous Kinetic Scrolling Text Strip */}
      <KineticMarquee />

      {/* Featured Projects Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#0D7A68] dark:text-emerald-400">
                01 / SELECTED WORKS
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Featured Projects
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-sm">
                Highlighted research prototypes, autonomous AI agents, and shipped software products.
              </p>
            </div>

            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F6254] dark:text-emerald-400 hover:underline group"
            >
              <span>View All Projects</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </ScrollReveal>

        {/* Projects Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-80 rounded-2xl editorial-card animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredProjects.map((project, idx) => (
              <ScrollReveal key={project.id} delay={idx * 90}>
                <ProjectCard project={project} />
              </ScrollReveal>
            ))}
          </div>
        )}
      </section>

      {/* What I Build Section */}
      <WhatIBuild />

      {/* About Preview Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <ScrollReveal>
          <div className="p-8 sm:p-12 rounded-3xl editorial-card relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
              <div className="lg:col-span-8 space-y-6">
                <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#0D7A68] dark:text-emerald-400">
                  03 / ABOUT SHAMS KHAN
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                  {settings?.education || 'B.Sc. in Artificial Intelligence & Machine Learning'}
                </h2>
                <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
                  {settings?.about_intro ||
                    'My passion lies at the intersection of deep learning research and practical software engineering. From writing custom neural architectures to deploying production-grade web systems and desktop inference tools, I craft digital experiences that deliver real value.'}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {[
                    'Deep Learning & Neural Architectures',
                    'Autonomous Multi-Agent Systems',
                    'Production-Grade REST & WebSockets',
                    'Clean Editorial UI & Software Design',
                  ].map((point) => (
                    <div key={point} className="flex items-center gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-[#0D7A68] dark:text-emerald-400 flex-shrink-0" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-3">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-[#0F6254] dark:text-emerald-400 bg-teal-50 dark:bg-emerald-500/10 border border-[#0F6254]/20 dark:border-emerald-500/30 hover:bg-teal-100/70 dark:hover:bg-emerald-500/20 transition-all group"
                  >
                    <span>Read Full Background &amp; Journey</span>
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-4 flex justify-center">
                <ProfileShowcaseCard settings={settings} size="md" />
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Tech Stack Section */}
      <TechStack />

      {/* Reversed Kinetic Marquee Band before Contact */}
      <KineticMarquee
        reverse
        variant="subtle"
        items={[
          'Building Ideas Into Digital Experiences',
          'Open For AI Engineering Roles',
          'Available For Freelance Builds',
          'Clean Architecture & Fast Execution',
          'Upload & Manage Live From Admin Console',
        ]}
      />

      {/* Quick Contact Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <ScrollReveal>
          <div className="text-center space-y-3 mb-10">
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#0D7A68] dark:text-emerald-400">
              05 / DIRECT CONNECT
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Have a Project or Question? Let&apos;s Talk.
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm">
              Whether you want to collaborate on an AI system, discuss an engineering role, or just say hello.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={120}>
          <div className="rounded-3xl editorial-card p-6 sm:p-10">
            <ContactForm />
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
};
