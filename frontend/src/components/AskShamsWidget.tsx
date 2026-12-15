import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles, X, Send, ArrowUpRight, Bot, Rocket, CheckCircle2, RotateCcw
} from 'lucide-react';
import { WhatsAppIcon } from './SocialIcons';
import { Project, Software, SiteSettings } from '../types';
import { projectsApi, softwareApi, settingsApi, messagesApi } from '../services/api';

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
  links?: Array<{ label: string; to: string; external?: boolean }>;
  examples?: string[];
  briefSummary?: {
    projectType: string;
    goal: string;
    timelineBudget: string;
    name: string;
    contact: string;
  };
}

type IntakeStep = 'idle' | 'type' | 'goal' | 'budget' | 'name' | 'contact' | 'done';

const DEFAULT_QA_PROMPTS = [
  '🚀 Build my project (Guided AI)',
  'Tell me about GenzyBot',
  'Tech stack & skills',
  'Contact & WhatsApp',
];

const PROJECT_TYPE_EXAMPLES = [
  'AI Chatbot / RAG Agent',
  'Full-Stack Website / SaaS',
  'AI Voice Calling Bot',
  'Automation / Desktop Tool',
];

const BUDGET_TIMELINE_EXAMPLES = [
  '1–2 Weeks (MVP) · Under ₹15k',
  '3–4 Weeks (Full Build) · ₹15k–₹50k',
  'Enterprise Custom · $500–$2,000+',
  'Flexible · Discuss on Call',
];

function getGoalExamplesForType(projectType: string): { hint: string; chips: string[] } {
  const lower = projectType.toLowerCase();
  if (lower.includes('voice') || lower.includes('call')) {
    return {
      hint: 'Example: "An AI phone agent that calls new leads in Hinglish within 30s and confirms COD orders."',
      chips: [
        'Hinglish/English Sales & Lead Follow-up Calls',
        'COD Order Confirmation & Cart Recovery Calling',
        '24/7 Support & Appointment Booking Voice Bot',
      ],
    };
  }
  if (lower.includes('chatbot') || lower.includes('rag') || lower.includes('agent')) {
    return {
      hint: 'Example: "A chatbot trained on my website/PDFs that answers questions on WhatsApp & saves leads."',
      chips: [
        'WhatsApp + Website Support Bot (PDF/Site trained)',
        'Lead Capture & Appointment Booking Chatbot',
        'Internal Document Search / pgvector RAG Bot',
      ],
    };
  }
  if (lower.includes('web') || lower.includes('saas') || lower.includes('site')) {
    return {
      hint: 'Example: "A modern web platform with Admin Panel, user login, dashboard, and payment/contact integration."',
      chips: [
        'Business Website + Admin Dashboard',
        'Full-Stack SaaS Platform + Auth & Billing',
        'AI-Powered Portfolio / Showcase Hub',
      ],
    };
  }
  return {
    hint: 'Example: "Automate daily data collection, generate PDF reports, or build a custom Windows desktop AI tool."',
    chips: [
      'Workflow Automation & Web Scraping Bot',
      'Custom Computer Vision / ML Pipeline',
      'Windows Desktop Utility / EXE Application',
    ],
  };
}

export const AskShamsWidget: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [projects, setProjects] = useState<Project[]>([]);
  const [softwareList, setSoftwareList] = useState<Software[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [submittingBrief, setSubmittingBrief] = useState(false);

  const [intakeStep, setIntakeStep] = useState<IntakeStep>('idle');
  const [draftBrief, setDraftBrief] = useState({
    projectType: '',
    goal: '',
    timelineBudget: '',
    name: '',
    contact: '',
  });

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: "Hi! I'm Shams' AI Assistant. Ask about his work (like GenzyBot), or tap \"Build my project\" and I'll guide you step-by-step with examples to submit your project brief!",
      links: [
        { label: 'Explore Projects', to: '/projects' },
        { label: 'Software Hub', to: '/software' },
      ],
      examples: DEFAULT_QA_PROMPTS,
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);

  const ensurePortfolioLoaded = () => {
    if (!loaded) {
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
  };

  useEffect(() => {
    if (open) ensurePortfolioLoaded();
  }, [open, loaded]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, submittingBrief]);

  const startProjectIntake = () => {
    setIntakeStep('type');
    setDraftBrief({ projectType: '', goal: '', timelineBudget: '', name: '', contact: '' });
    setMessages((prev) => [
      ...prev,
      {
        id: `intake-start-${Date.now()}`,
        role: 'assistant',
        text: "Awesome — let's design your project brief step-by-step! (1/5)\n\nWhat type of project do you want Shams to build?\nExample: Pick a template below or type your own idea.",
        examples: PROJECT_TYPE_EXAMPLES,
      },
    ]);
  };

  useEffect(() => {
    const handleExternalOpen = (e: Event) => {
      const custom = e as CustomEvent<{ mode?: 'intake' | 'qa' }>;
      setOpen(true);
      ensurePortfolioLoaded();
      if (custom.detail?.mode === 'intake') {
        startProjectIntake();
      }
    };
    window.addEventListener('open-shams-ai', handleExternalOpen);
    return () => window.removeEventListener('open-shams-ai', handleExternalOpen);
  }, []);

  const whatsappBaseUrl = (text?: string) => {
    const rawNum = settings?.whatsapp_number || '+91 9604603977';
    const digits = rawNum.replace(/[^0-9]/g, '');
    const encoded = text ? `?text=${encodeURIComponent(text)}` : '';
    return `https://wa.me/${digits}${encoded}`;
  };

  const buildStandardReply = (query: string): Omit<ChatMessage, 'id' | 'role'> => {
    const q = query.toLowerCase();

    if (q.includes('genzybot')) {
      return {
        text: 'GenzyBot (www.genzybot.in) is Shams’ flagship Autonomous AI Agent Studio & Neural Voice Telephony platform — featuring PostgreSQL pgvector RAG, 480ms Hinglish/English voice calling, Meta WhatsApp Cloud API, CRM lead capture, and Delhivery/Shipmozo tracking.',
        links: [
          { label: 'View GenzyBot Case Study', to: '/projects/genzybot-ai-platform' },
          { label: 'Open www.genzybot.in', to: 'https://www.genzybot.in', external: true },
        ],
        examples: DEFAULT_QA_PROMPTS,
      };
    }

    if (q.includes('software') || q.includes('download') || q.includes('exe')) {
      const names =
        softwareList.length > 0
          ? softwareList
              .slice(0, 4)
              .map((s) => `${s.name}${s.latest_release ? ` (${s.latest_release.version})` : ''}`)
              .join(', ')
          : 'standalone desktop tools and AI inference utilities';
      return {
        text: `Shams publishes downloadable utilities in the Software Hub (${names}) with changelogs and installation guides.`,
        links: [{ label: 'Open Software Hub', to: '/software' }],
        examples: DEFAULT_QA_PROMPTS,
      };
    }

    if (q.includes('project') || q.includes('ai') || q.includes('work') || q.includes('portfolio')) {
      const top = projects.slice(0, 3);
      if (top.length > 0) {
        const summary = top.map((p) => `• ${p.title} (${p.status})`).join('\n');
        return {
          text: `Highlighted builds from Shams' portfolio:\n${summary}`,
          links: [
            ...top.map((p) => ({ label: p.title, to: `/projects/${p.slug}` })),
            { label: 'View All Projects', to: '/projects' },
          ],
          examples: DEFAULT_QA_PROMPTS,
        };
      }
      return {
        text: 'Shams builds AI/ML systems, autonomous RAG chatbots, voice telephony agents, and full-stack web platforms.',
        links: [{ label: 'Explore Projects', to: '/projects' }],
        examples: DEFAULT_QA_PROMPTS,
      };
    }

    if (q.includes('skill') || q.includes('stack') || q.includes('tech') || q.includes('python')) {
      const skills = settings?.skills?.length
        ? settings.skills.join(', ')
        : 'Python, PyTorch, FastAPI, React, TypeScript, PostgreSQL (pgvector), LangChain, Docker';
      return {
        text: `Core stack & technologies: ${skills}.`,
        links: [{ label: 'About & Skills', to: '/about' }],
        examples: DEFAULT_QA_PROMPTS,
      };
    }

    if (q.includes('contact') || q.includes('whatsapp') || q.includes('instagram') || q.includes('email')) {
      const email = settings?.contact_email || 'Khanshams5055@gmail.com';
      const wa = settings?.whatsapp_number || '+91 9604603977';
      const links: ChatMessage['links'] = [
        { label: 'Chat on WhatsApp', to: whatsappBaseUrl('Hi Shams! I saw your portfolio.'), external: true },
        { label: 'Open Contact Page', to: '/contact' },
      ];
      if (settings?.instagram_url) {
        links.push({ label: 'Instagram', to: settings.instagram_url, external: true });
      }
      return {
        text: `Reach Shams directly:\n• Email: ${email}\n• WhatsApp: ${wa}\nOr tap "Build my project" to submit a guided project brief right here!`,
        links,
        examples: DEFAULT_QA_PROMPTS,
      };
    }

    return {
      text: `Shams Khan (B.Sc. in Artificial Intelligence & Machine Learning) builds AI agents, FastAPI backends, and full-stack web platforms (${projects.length} projects published). Want to start a guided project brief?`,
      links: [
        { label: 'Explore Projects', to: '/projects' },
        { label: 'Contact Shams', to: '/contact' },
      ],
      examples: DEFAULT_QA_PROMPTS,
    };
  };

  const handleIntakeResponse = async (answer: string) => {
    if (intakeStep === 'type') {
      const next = { ...draftBrief, projectType: answer };
      setDraftBrief(next);
      setIntakeStep('goal');
      const goalInfo = getGoalExamplesForType(answer);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-goal-${Date.now()}`,
          role: 'assistant',
          text: `Got it — "${answer}"! (2/5)\n\nBriefly tell me what key features or problem you want solved:\n${goalInfo.hint}`,
          examples: goalInfo.chips,
        },
      ]);
      return;
    }

    if (intakeStep === 'goal') {
      const next = { ...draftBrief, goal: answer };
      setDraftBrief(next);
      setIntakeStep('budget');
      setMessages((prev) => [
        ...prev,
        {
          id: `a-budget-${Date.now()}`,
          role: 'assistant',
          text: "Sounds like a strong build! (3/5)\n\nWhat timeline & budget range are you targeting?\nExample: \"Launch in 2 weeks, ₹15k–₹35k\" or pick an option:",
          examples: BUDGET_TIMELINE_EXAMPLES,
        },
      ]);
      return;
    }

    if (intakeStep === 'budget') {
      const next = { ...draftBrief, timelineBudget: answer };
      setDraftBrief(next);
      setIntakeStep('name');
      setMessages((prev) => [
        ...prev,
        {
          id: `a-name-${Date.now()}`,
          role: 'assistant',
          text: 'Perfect! (4/5)\n\nWhat is your full name?\nExample: "Aarav Verma"',
        },
      ]);
      return;
    }

    if (intakeStep === 'name') {
      if (answer.trim().length < 2) {
        setMessages((prev) => [
          ...prev,
          {
            id: `a-name-err-${Date.now()}`,
            role: 'assistant',
            text: 'Please enter at least 2 characters for your name (Example: "Aarav Verma").',
          },
        ]);
        return;
      }
      const next = { ...draftBrief, name: answer.trim() };
      setDraftBrief(next);
      setIntakeStep('contact');
      setMessages((prev) => [
        ...prev,
        {
          id: `a-contact-${Date.now()}`,
          role: 'assistant',
          text: `Nice to meet you, ${next.name}! Last step (5/5):\n\nEnter your Email address (and optional WhatsApp number) so Shams can reach out with a plan.\nExample: "aarav@gmail.com, +91 98XXXXXXXX"`,
        },
      ]);
      return;
    }

    if (intakeStep === 'contact') {
      const emailMatch = answer.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/);
      if (!emailMatch) {
        setMessages((prev) => [
          ...prev,
          {
            id: `a-email-err-${Date.now()}`,
            role: 'assistant',
            text: 'Please include a valid email address (e.g. "you@gmail.com") so I can save your brief to Shams’ inbox — or jump straight to WhatsApp below:',
            links: [
              {
                label: 'Send Brief on WhatsApp Instead',
                to: whatsappBaseUrl(
                  `Hi Shams! I'm ${draftBrief.name}.\nProject: ${draftBrief.projectType}\nDetails: ${draftBrief.goal}\nTimeline/Budget: ${draftBrief.timelineBudget}\nContact: ${answer}`
                ),
                external: true,
              },
            ],
          },
        ]);
        return;
      }

      const clientEmail = emailMatch[0];
      const finalBrief = { ...draftBrief, contact: answer.trim() };
      setDraftBrief(finalBrief);
      setSubmittingBrief(true);

      const formattedMessage = [
        `[AI Project Intake Brief]`,
        `Project Type: ${finalBrief.projectType}`,
        `Features & Goal: ${finalBrief.goal}`,
        `Timeline & Budget: ${finalBrief.timelineBudget}`,
        `Contact Info: ${finalBrief.contact}`,
      ].join('\n');

      const waSummary = `Hi Shams! I filled a project brief on your website:\n• Name: ${finalBrief.name}\n• Project: ${finalBrief.projectType}\n• Goal: ${finalBrief.goal}\n• Timeline/Budget: ${finalBrief.timelineBudget}\n• Email: ${clientEmail}`;

      try {
        await messagesApi.sendMessage({
          full_name: finalBrief.name.slice(0, 95),
          email: clientEmail,
          subject: `[AI Brief] ${finalBrief.projectType}`.slice(0, 145),
          message: formattedMessage.slice(0, 2900),
        });

        setIntakeStep('done');
        setMessages((prev) => [
          ...prev,
          {
            id: `a-done-${Date.now()}`,
            role: 'assistant',
            text: `All done, ${finalBrief.name}! Your project brief has been saved directly to Shams' Admin Inbox.`,
            briefSummary: finalBrief,
            links: [
              { label: 'Send Directly on WhatsApp', to: whatsappBaseUrl(waSummary), external: true },
              { label: 'Explore Projects', to: '/projects' },
            ],
            examples: DEFAULT_QA_PROMPTS,
          },
        ]);
      } catch {
        setIntakeStep('done');
        setMessages((prev) => [
          ...prev,
          {
            id: `a-fallback-${Date.now()}`,
            role: 'assistant',
            text: `Your project summary is ready! Tap below to send it straight to Shams on WhatsApp or via the Contact form:`,
            briefSummary: finalBrief,
            links: [
              { label: 'Send Brief on WhatsApp', to: whatsappBaseUrl(waSummary), external: true },
              { label: 'Open Contact Form', to: '/contact' },
            ],
          },
        ]);
      } finally {
        setSubmittingBrief(false);
      }
    }
  };

  const handleSend = (textToSend?: string) => {
    const trimmed = (textToSend ?? input).trim();
    if (!trimmed || submittingBrief) return;
    if (!textToSend) setInput('');

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);

    const lower = trimmed.toLowerCase();
    const wantsIntake =
      lower.includes('build my project') ||
      lower.includes('guided ai') ||
      lower.includes('banwana') ||
      lower.includes('banana hai') ||
      lower.includes('banani hai') ||
      lower.includes('need a website') ||
      lower.includes('need an ai') ||
      lower.includes('want a project') ||
      lower.includes('start project') ||
      lower.includes('hire shams') ||
      lower.includes('get a quote');

    if (intakeStep !== 'idle' && intakeStep !== 'done') {
      void handleIntakeResponse(trimmed);
      return;
    }

    if (wantsIntake) {
      startProjectIntake();
      return;
    }

    const reply = buildStandardReply(trimmed);
    setMessages((prev) => [
      ...prev,
      {
        id: `a-${Date.now() + 1}`,
        role: 'assistant',
        text: reply.text,
        links: reply.links,
        examples: reply.examples,
      },
    ]);
  };

  const stepIndexMap: Record<IntakeStep, number> = {
    idle: 0,
    type: 1,
    goal: 2,
    budget: 3,
    name: 4,
    contact: 5,
    done: 5,
  };
  const isIntakeActive = intakeStep !== 'idle' && intakeStep !== 'done';

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="mb-3 w-[345px] sm:w-[400px] rounded-2xl editorial-card overflow-hidden flex flex-col max-h-[540px] animate-hero-in">
          {/* Header */}
          <div className="px-4 py-3 bg-[#0F6254] dark:bg-emerald-950/95 text-white border-b border-white/10 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-white/15 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-emerald-200" />
                </div>
                <div>
                  <div className="text-xs font-mono font-semibold tracking-wider uppercase">
                    {isIntakeActive ? `AI Project Guide (${stepIndexMap[intakeStep]}/5)` : 'Ask Shams · AI'}
                  </div>
                  <div className="text-[11px] text-emerald-100/80">
                    {isIntakeActive ? 'Answering step-by-step with examples' : 'Portfolio Q&A & Guided Project Brief'}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {isIntakeActive ? (
                  <button
                    type="button"
                    onClick={() => {
                      setIntakeStep('idle');
                      setMessages((prev) => [
                        ...prev,
                        {
                          id: `cancel-${Date.now()}`,
                          role: 'assistant',
                          text: 'No problem! Switched back to Portfolio Q&A. Ask me anything or restart the guided brief anytime.',
                          examples: DEFAULT_QA_PROMPTS,
                        },
                      ]);
                    }}
                    title="Exit guided builder"
                    className="p-1.5 rounded-lg hover:bg-white/15 transition-colors text-emerald-100"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={startProjectIntake}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-[11px] font-medium transition-colors"
                  >
                    <Rocket className="w-3 h-3" />
                    <span>New Project</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-white/15 transition-colors"
                  aria-label="Close assistant"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {isIntakeActive && (
              <div className="w-full h-1 rounded-full bg-white/20 overflow-hidden">
                <div
                  className="h-full bg-emerald-300 transition-all duration-300"
                  style={{ width: `${(stepIndexMap[intakeStep] / 5) * 100}%` }}
                />
              </div>
            )}
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="p-4 space-y-3 overflow-y-auto flex-1 bg-slate-50/70 dark:bg-[#0B0F17]/90">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[90%] px-3.5 py-2.5 rounded-2xl text-[13px] leading-relaxed whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-[#0F6254] text-white rounded-br-sm'
                      : 'bg-white dark:bg-[#141A26] text-slate-700 dark:text-slate-200 border border-slate-900/10 dark:border-white/10 rounded-bl-sm shadow-xs'
                  }`}
                >
                  {msg.text}
                </div>

                {msg.briefSummary && (
                  <div className="mt-2 w-full rounded-xl bg-white dark:bg-[#141A26] border border-[#0F6254]/25 dark:border-emerald-500/30 p-3 text-xs space-y-1.5">
                    <div className="flex items-center gap-1.5 font-mono font-semibold text-[#0F6254] dark:text-emerald-400">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>SUBMITTED PROJECT BRIEF</span>
                    </div>
                    <div className="text-slate-600 dark:text-slate-300 space-y-0.5 text-[11.5px]">
                      <div><strong className="text-slate-900 dark:text-white">Client:</strong> {msg.briefSummary.name}</div>
                      <div><strong className="text-slate-900 dark:text-white">Type:</strong> {msg.briefSummary.projectType}</div>
                      <div><strong className="text-slate-900 dark:text-white">Scope:</strong> {msg.briefSummary.goal}</div>
                      <div><strong className="text-slate-900 dark:text-white">Budget/Timeline:</strong> {msg.briefSummary.timelineBudget}</div>
                    </div>
                  </div>
                )}

                {msg.examples && msg.examples.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {msg.examples.map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => handleSend(chip)}
                        className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-white dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:bg-teal-50 dark:hover:bg-emerald-500/15 hover:text-[#0F6254] dark:hover:text-emerald-300 border border-slate-900/10 dark:border-white/10 transition-colors text-left"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                )}

                {msg.links && msg.links.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {msg.links.map((lnk) =>
                      lnk.external ? (
                        <a
                          key={lnk.to + lnk.label}
                          href={lnk.to}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[#0F6254] text-white hover:bg-[#0B4D42] dark:bg-emerald-500 dark:text-slate-950 transition-colors"
                        >
                          {lnk.label.toLowerCase().includes('whatsapp') && <WhatsAppIcon className="w-3 h-3" />}
                          <span>{lnk.label}</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      ) : (
                        <Link
                          key={lnk.to + lnk.label}
                          to={lnk.to}
                          onClick={() => setOpen(false)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-medium bg-white dark:bg-white/5 text-[#0F6254] dark:text-emerald-400 border border-[#0F6254]/20 dark:border-emerald-500/30 hover:bg-teal-50 dark:hover:bg-emerald-500/10 transition-colors"
                        >
                          <span>{lnk.label}</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </Link>
                      )
                    )}
                  </div>
                )}
              </div>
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
              disabled={submittingBrief}
              placeholder={
                isIntakeActive
                  ? 'Type your answer or tap an example above...'
                  : 'Ask a question or type "Build my project"...'
              }
              className="flex-1 px-3 py-2 rounded-xl text-xs editorial-input"
            />
            <button
              type="submit"
              disabled={submittingBrief}
              className="p-2 rounded-xl bg-[#0F6254] hover:bg-[#0B4D42] dark:bg-emerald-500 dark:text-slate-950 text-white transition-colors disabled:opacity-50"
              aria-label="Send message"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Pill Button */}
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
