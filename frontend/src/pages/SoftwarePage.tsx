import React, { useState, useEffect } from 'react';
import { FileText, ChevronDown, ChevronUp } from 'lucide-react';
import { Software } from '../types';
import { softwareApi, analyticsApi } from '../services/api';
import { SoftwareCard } from '../components/SoftwareCard';

const renderFormattedGuide = (text: string) => {
  const blocks = text.split(/(```[\s\S]*?```)/g);
  return blocks.map((block, bIdx) => {
    if (block.startsWith('```') && block.endsWith('```')) {
      const lines = block.slice(3, -3).split('\n');
      const firstLine = lines[0]?.trim() || '';
      const hasLang = /^[a-zA-Z0-9_-]+$/.test(firstLine);
      const codeContent = (hasLang ? lines.slice(1) : lines).join('\n').trim();
      return (
        <pre
          key={`code-${bIdx}`}
          className="p-3.5 rounded-xl bg-slate-900 dark:bg-[#090C12] text-emerald-300 font-mono text-[11px] overflow-x-auto border border-slate-900/10 dark:border-white/10"
        >
          <code>{codeContent}</code>
        </pre>
      );
    }

    return block.split('\n').map((rawLine, index) => {
      const line = rawLine.trim();
      if (!line) return <div key={`${bIdx}-${index}`} className="h-1.5" />;

      if (line.startsWith('### ')) {
        return (
          <h4
            key={`${bIdx}-${index}`}
            className="font-display text-sm font-bold text-slate-900 dark:text-white pt-2"
          >
            {line.replace(/^###\s+/, '')}
          </h4>
        );
      }

      if (line.startsWith('- ') || /^\d+\.\s/.test(line)) {
        const cleaned = line.replace(/^-\s+/, '').replace(/^\d+\.\s+/, '');
        const parts = cleaned.split(/(`[^`]+`)/g);
        return (
          <div key={`${bIdx}-${index}`} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0F6254] dark:bg-emerald-400 mt-1.5 flex-shrink-0" />
            <span>
              {parts.map((part, i) =>
                part.startsWith('`') && part.endsWith('`') ? (
                  <code
                    key={i}
                    className="px-1.5 py-0.5 mx-0.5 rounded bg-slate-200/80 dark:bg-white/10 font-mono text-[11px] text-[#0F6254] dark:text-emerald-300"
                  >
                    {part.slice(1, -1)}
                  </code>
                ) : (
                  <React.Fragment key={i}>{part.replace(/\*\*/g, '')}</React.Fragment>
                )
              )}
            </span>
          </div>
        );
      }

      return (
        <p key={`${bIdx}-${index}`} className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
          {line.replace(/\*\*/g, '')}
        </p>
      );
    });
  });
};

export const SoftwarePage: React.FC = () => {
  const [softwareList, setSoftwareList] = useState<Software[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSoftware, setSelectedSoftware] = useState<Software | null>(null);
  const [expandedChangelog, setExpandedChangelog] = useState<number | null>(null);

  useEffect(() => {
    analyticsApi.trackView('/software');

    const loadSoftware = async () => {
      try {
        const list = await softwareApi.getSoftwareList();
        setSoftwareList(list);
        if (list.length > 0) {
          setSelectedSoftware(list[0]);
        }
      } catch (err) {
        console.error('Failed to load software', err);
      } finally {
        setLoading(false);
      }
    };

    loadSoftware();
  }, []);

  return (
    <div>
      {/* Header Band */}
      <div className="pt-32 pb-12 hero-editorial-mesh border-b border-slate-900/[0.06] dark:border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#0D7A68] dark:text-emerald-400">
            STANDALONE SOFTWARE &amp; DESKTOP TOOLS
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Software Hub &amp; Utilities
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-base max-w-2xl mx-auto">
            Production desktop executables, offline AI inference utilities, and automation scripts crafted by Shams Khan.
          </p>
        </div>
      </div>

      <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Software List Cards */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2].map((n) => (
              <div key={n} className="h-64 rounded-2xl editorial-card animate-pulse" />
            ))}
          </div>
        ) : softwareList.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {softwareList.map((software) => (
              <div
                key={software.id}
                onClick={() => setSelectedSoftware(software)}
                className={`cursor-pointer rounded-2xl transition-all ${
                  selectedSoftware?.id === software.id
                    ? 'ring-2 ring-[#0F6254]/30 dark:ring-emerald-400/40'
                    : ''
                }`}
              >
                <SoftwareCard software={software} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 rounded-2xl editorial-card">
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              No downloadable software currently published.
            </p>
          </div>
        )}

        {/* Detailed Technical Guide & Changelog for Highlighted Tool */}
        {selectedSoftware && (
          <div className="rounded-3xl editorial-card p-8 sm:p-10 space-y-8">
            <div className="border-b border-slate-900/[0.06] dark:border-white/[0.06] pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#0D7A68] dark:text-emerald-400 mb-1">
                  Detailed Specification
                </div>
                <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {selectedSoftware.name}
                </h2>
              </div>
              <div className="flex items-center gap-3 text-xs font-mono text-slate-600 dark:text-slate-300">
                <span className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-900/5 dark:border-white/10">
                  {selectedSoftware.os_compatibility}
                </span>
                <span className="px-3 py-1 rounded-lg bg-teal-50 dark:bg-emerald-500/10 text-[#0F6254] dark:text-emerald-400 border border-[#0F6254]/20 dark:border-emerald-500/20">
                  {selectedSoftware.total_downloads} total downloads
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Description & Installation */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white mb-2">
                    About This Software
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed whitespace-pre-line">
                    {selectedSoftware.full_description}
                  </p>
                </div>

                {selectedSoftware.installation_instructions && (
                  <div className="p-5 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-900/[0.07] dark:border-white/[0.07] space-y-2.5">
                    <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#0D7A68] dark:text-emerald-400">
                      <FileText className="w-4 h-4" />
                      <span>Installation Instructions</span>
                    </div>
                    <div className="space-y-1.5">
                      {renderFormattedGuide(selectedSoftware.installation_instructions)}
                    </div>
                  </div>
                )}
              </div>

              {/* Releases & Changelog */}
              <div className="lg:col-span-5 space-y-4">
                <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  Release History &amp; Changelog
                </h3>

                {selectedSoftware.releases && selectedSoftware.releases.length > 0 ? (
                  <div className="space-y-3">
                    {selectedSoftware.releases.map((rel) => (
                      <div
                        key={rel.id}
                        className="p-4 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-900/[0.06] dark:border-white/[0.07] space-y-2 text-xs"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono font-bold text-[#0F6254] dark:text-emerald-400">
                            {rel.version}
                          </span>
                          <span className="text-[11px] text-slate-500 font-mono">
                            {new Date(rel.release_date).toLocaleDateString()}
                          </span>
                        </div>
                        {rel.release_notes && (
                          <p className="text-slate-700 dark:text-slate-300">{rel.release_notes}</p>
                        )}
                        {rel.changelog && (
                          <div className="pt-2 border-t border-slate-900/[0.06] dark:border-white/[0.06]">
                            <button
                              onClick={() =>
                                setExpandedChangelog(expandedChangelog === rel.id ? null : rel.id)
                              }
                              className="flex items-center gap-1 text-[11px] font-mono text-slate-500 hover:text-slate-900 dark:hover:text-white"
                            >
                              <span>{expandedChangelog === rel.id ? 'Hide' : 'View'} full changelog</span>
                              {expandedChangelog === rel.id ? (
                                <ChevronUp className="w-3 h-3" />
                              ) : (
                                <ChevronDown className="w-3 h-3" />
                              )}
                            </button>
                            {expandedChangelog === rel.id && (
                              <pre className="mt-2 text-[11px] text-slate-600 dark:text-slate-400 font-mono whitespace-pre-wrap">
                                {rel.changelog}
                              </pre>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-500">No releases registered yet.</p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
