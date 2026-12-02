import React, { useState } from 'react';
import { Download, Monitor, ArrowDownToLine, Terminal } from 'lucide-react';
import { Software } from '../types';
import { softwareApi } from '../services/api';

interface SoftwareCardProps {
  software: Software;
}

export const SoftwareCard: React.FC<SoftwareCardProps> = ({ software }) => {
  const [downloading, setDownloading] = useState(false);
  const [downloadCount, setDownloadCount] = useState(software.total_downloads);
  const latest = software.latest_release;

  const handleDownload = async () => {
    try {
      setDownloading(true);
      const res = await softwareApi.downloadSoftware(software.id);
      if (res.download_url) {
        setDownloadCount((prev) => prev + 1);
        const a = document.createElement('a');
        a.href = res.download_url;
        a.download = '';
        a.target = '_blank';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      }
    } catch (e) {
      console.error('Download failed', e);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="rounded-2xl editorial-card editorial-card-hover p-6 flex flex-col justify-between space-y-6">
      <div className="space-y-4">
        {/* Header: Icon, Name, Version */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-teal-50 dark:bg-emerald-500/10 border border-[#0F6254]/15 dark:border-emerald-500/25 flex items-center justify-center text-[#0D7A68] dark:text-emerald-400 flex-shrink-0">
              {software.icon_url ? (
                <img src={software.icon_url} alt={software.name} className="w-8 h-8 object-cover rounded-lg" />
              ) : (
                <Terminal className="w-5 h-5" />
              )}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {software.name}
                </h3>
                {latest && (
                  <span className="px-2 py-0.5 text-[11px] font-mono rounded-md bg-teal-50 dark:bg-emerald-500/10 text-[#0F6254] dark:text-emerald-400 border border-[#0F6254]/20 dark:border-emerald-500/30">
                    {latest.version}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-0.5">
                {software.category}
              </p>
            </div>
          </div>

          <div className="text-xs font-mono text-slate-500 dark:text-slate-400 flex items-center gap-1 flex-shrink-0">
            <ArrowDownToLine className="w-3.5 h-3.5 text-[#0D7A68] dark:text-emerald-400" />
            <span>{downloadCount}</span>
          </div>
        </div>

        {/* Short description */}
        <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
          {software.short_description}
        </p>

        {/* OS Compatibility */}
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-mono">
          <Monitor className="w-4 h-4 text-[#0D7A68] dark:text-emerald-400" />
          <span>Compatible with: {software.os_compatibility}</span>
        </div>

        {/* Latest Release Details */}
        {latest && (
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-900/[0.06] dark:border-white/[0.07] space-y-1.5 text-xs">
            <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 font-mono text-[11px]">
              <span>RELEASE NOTES</span>
              <span>{latest.file_size_mb ? `${latest.file_size_mb} MB` : 'Binary'}</span>
            </div>
            <p className="text-slate-700 dark:text-slate-300 line-clamp-2">
              {latest.release_notes || 'Stable production release.'}
            </p>
          </div>
        )}
      </div>

      {/* Download Action */}
      <div className="pt-1 flex items-center gap-3">
        <button
          onClick={handleDownload}
          disabled={downloading}
          className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm text-white bg-[#0F6254] hover:bg-[#0B4D42] dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-slate-950 shadow-sm hover:shadow-md transition-all disabled:opacity-50"
        >
          <Download className="w-4 h-4" />
          <span>{downloading ? 'Preparing Download...' : 'Download Installer'}</span>
        </button>
      </div>
    </div>
  );
};
