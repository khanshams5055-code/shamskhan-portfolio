import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, X, Send, ArrowUpRight, Bot, Terminal, FolderGit2, Mail } from 'lucide-react';
import { Project, Software, SiteSettings } from '../types';
import { projectsApi, softwareApi, settingsApi } from '../services/api';

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
  links?: Array<{ label: string; to: string }>;
}

const SUGGESTED_PROMPTS = [
  'What AI projects has Shams built?',
  'Show downloadable software',
  'Tech stack & skills',
  'How can I contact Shams?',
];

export const AskShamsWidget: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [projects, setProjects] = useState<Project[]>([]);
  const [softwareList, setSoftwareList] = useState<Software[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: "Hi! I'm Shams' portfolio assistant. Ask me about his AI/ML projects, downloadable software tools, tech stack, or availability.",
      links: [
        { label: 'Browse Projects', to: '/projects' },
        { label: 'Software Hub', to: '/software' },
      ],
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && !loaded) {
      Promise.all([
        projectsApi.getProjects({ per_page: 20 }),
        softwareApi.getSoftwareList(),
        settingsApi.getSettings(),
      ])
        .then(([projRes, swRes, setRes]) => {
          setProjects(projRes.items || []);
          setSoftwareList(swRes || []);
          setSettings(setRes);
          setLoaded(true);
        })
        .catch(() => setLoaded(true));
    }
  }, [open, loaded]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  const buildReply = (query: string): Omit<ChatMessage, 'id' | 'role'> => {
    const q = query.toLowerCase();

    if (q.includes('software') || q.includes('download') || q.includes('app') || q.includes('tool')) {
      if (softwareList.length > 0) {
        const names = softwareList
          .slice(0, 4)
          .map((s) => `${s.name}${s.latest_release ? ` (${s.latest_release.version})` : ''}`)
          .join(', ');
        return {
          text: `Shams publishes standalone desktop tools and utilities in the Software Hub, including: ${names}. You can view changelogs, OS compatibility, and download installers directly.`,
          links: [{ label: 'Open Software Hub', to: '/software' }],
        };
      }
      return {
        text: 'You can explore all standalone utilities, release notes, and installers on the Software Hub page.',
        links: [{ label: 'Open Software Hub', to: '/software' }],
      };
    }

    if (q.includes('project') || q.includes('ai') || q.includes('ml') || q.includes('work') || q.includes('build')) {
      const top = projects.slice(0, 3);
      if (top.length > 0) {
        const summary = top.map((p) => `• ${p.title} (${p.status})`).join('\n');
        return {
          text: `Here are some highlighted builds from Shams' portfolio:\n${summary}`,
          links: [
            ...top.map((p) => ({ label: p.title, to: `/projects/${p.slug}` })),
            { label: 'View All Projects', to: '/projects' },
          ],
        };
      }
      return {
        text: 'Shams builds AI/ML systems, computer vision pipelines, LLM agents, and full-stack web applications.',
        links: [{ label: 'Explore Projects', to: '/projects' }],
      };
    }

    if (q.includes('skill') || q.includes('stack') || q.includes('tech') || q.includes('python') || q.includes('react')) {
      const skills = settings?.skills?.length
        ? settings.skills.join(', ')
        : 'Python, PyTorch, TensorFlow, FastAPI, React, TypeScript, LangChain, OpenCV, Docker, PostgreSQL';
      return {
        text: `Core stack & technologies: ${skills}.`,
        links: [{ label: 'Full Profile & About', to: '/about' }],
      };
    }

    if (q.includes('contact') || q.includes('hire') || q.includes('email') || q.includes('whatsapp') || q.includes('collaborat')) {
      const emailPart = settings?.contact_email ? ` Email: ${settings.contact_email}.` : '';
      return {
        text: `Shams is open for AI engineering roles, freelance builds, and research collaborations.${emailPart} You can send a direct message right from the Contact page.`,
        links: [{ label: 'Contact Shams', to: '/contact' }],
      };
    }

    if (q.includes('education') || q.includes('study') || q.includes('degree') || q.includes('about') || q.includes('who')) {
      return {
        text: `${settings?.education || 'B.Sc. in Artificial Intelligence & Machine Learning'}. ${settings?.about_intro || 'Focused on neural architectures, intelligent backend systems, and modern web software.'}`,
        links: [{ label: 'Read About Shams', to: '/about' }],
      };
    }

    return {
      text: `Shams Khan (B.Sc. in Artificial Intelligence & Machine Learning) is an AI & full-stack software developer building neural systems, FastAPI backends, and interactive web/desktop applications (${projects.length} projects published).`,
      links: [
        { label: 'Explore Projects', to: '/projects' },
        { label: 'Get in Touch', to: '/contact' },
      ],
    };
  };

  const handleSend = (textToSend?: string) => {
    const trimmed = (textToSend ?? input).trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const reply = buildReply(trimmed);
    const botMsg: ChatMessage = {
      id: `a-${Date.now() + 1}`,
      role: 'assistant',
      text: reply.text,
      links: reply.links,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    if (!textToSend) setInput('');
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {/* Expanded Assistant Panel */}
      {open && (
        <div className="mb-3 w-[340px] sm:w-[380px] rounded-2xl editorial-card overflow-hidden flex flex-col max-h-[500px] animate-in fade-in slide-in-from-bottom-4 duration-200">
          {/* Header */}
          <div className="px-4 py-3.5 bg-[#0F6254] dark:bg-emerald-950/90 text-white flex items-center justify-between border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-white/15 flex items-center justify-center">
                <Bot className="w-4 h-4 text-emerald-200" />
              </div>
              <div>
                <div className="text-xs font-mono font-semibold tracking-wider uppercase">
                  Ask Shams · AI
                </div>
                <div className="text-[11px] text-emerald-100/80">
                  Interactive portfolio concierge
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1.5 rounded-lg hover:bg-white/15 transition-colors"
              aria-label="Close assistant"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="p-4 space-y-3 overflow-y-auto flex-1 bg-slate-50/70 dark:bg-[#0B0F17]/90">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] px-3.5 py-2.5 rounded-2xl text-[13px] leading-relaxed whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-[#0F6254] text-white rounded-br-sm'
                      : 'bg-white dark:bg-[#141A26] text-slate-700 dark:text-slate-200 border border-slate-900/10 dark:border-white/10 rounded-bl-sm shadow-xs'
                  }`}
                >
                  {msg.text}
                </div>
                {msg.links && msg.links.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {msg.links.map((lnk) => (
                      <Link
                        key={lnk.to + lnk.label}
                        to={lnk.to}
                        onClick={() => setOpen(false)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-medium bg-white dark:bg-white/5 text-[#0F6254] dark:text-emerald-400 border border-[#0F6254]/20 dark:border-emerald-500/30 hover:bg-teal-50 dark:hover:bg-emerald-500/10 transition-colors"
                      >
                        <span>{lnk.label}</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Quick Prompt Chips */}
          <div className="px-3 py-2 border-t border-slate-900/5 dark:border-white/5 bg-white dark:bg-[#111622] flex gap-1.5 overflow-x-auto">
            {SUGGESTED_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => handleSend(prompt)}
                className="px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:bg-teal-50 dark:hover:bg-emerald-500/10 hover:text-[#0F6254] dark:hover:text-emerald-400 border border-slate-900/5 dark:border-white/10 transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-2.5 border-t border-slate-900/10 dark:border-white/10 bg-white dark:bg-[#111622] flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, skills, software..."
              className="flex-1 px-3 py-2 rounded-xl text-xs editorial-input"
            />
            <button
              type="submit"
              className="p-2 rounded-xl bg-[#0F6254] hover:bg-[#0B4D42] dark:bg-emerald-500 dark:text-slate-950 text-white transition-colors"
              aria-label="Send question"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Pill Button matching Sanu Sharma reference */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white/95 dark:bg-[#131926]/95 backdrop-blur-md border border-slate-900/10 dark:border-white/15 shadow-editorial hover:shadow-editorial-hover transition-all duration-200 hover:-translate-y-0.5"
      >
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        <span className="text-[11px] font-mono font-semibold tracking-[0.14em] text-slate-800 dark:text-slate-100 uppercase">
          Ask Shams · AI
        </span>
        <Sparkles className="w-3.5 h-3.5 text-[#0F6254] dark:text-emerald-400" />
      </button>
    </div>
  );
};
