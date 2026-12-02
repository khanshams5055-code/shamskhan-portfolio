import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { messagesApi } from '../services/api';

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await messagesApi.sendMessage(formData);
      setSubmitted(true);
      setFormData({ full_name: '', email: '', subject: '', message: '' });
    } catch (err: any) {
      setError(
        err.response?.data?.detail ||
          'Failed to send message. Please verify your fields or try again shortly.'
      );
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="p-8 rounded-2xl bg-teal-50/70 dark:bg-emerald-500/10 border border-[#0F6254]/20 dark:border-emerald-500/30 text-center space-y-4">
        <div className="w-14 h-14 mx-auto rounded-full bg-[#0F6254]/15 dark:bg-emerald-500/20 flex items-center justify-center text-[#0F6254] dark:text-emerald-400">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          Message Received!
        </h3>
        <p className="text-slate-600 dark:text-slate-300 text-sm max-w-md mx-auto leading-relaxed">
          Thank you for reaching out. Your message has been saved directly to my private inbox, and I will get back to you shortly.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-2 px-5 py-2.5 rounded-xl text-xs font-mono font-semibold bg-white dark:bg-white/10 text-[#0F6254] dark:text-emerald-300 border border-[#0F6254]/25 dark:border-emerald-500/30 hover:bg-teal-50 dark:hover:bg-white/15 transition-colors"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 text-rose-700 dark:text-rose-300 text-sm flex items-center gap-3">
          <AlertCircle className="w-5 h-5 flex-shrink-0 text-rose-500" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label className="text-xs font-mono font-medium text-slate-700 dark:text-slate-300">
            Full Name <span className="text-[#0F6254] dark:text-emerald-400">*</span>
          </label>
          <input
            type="text"
            name="full_name"
            required
            value={formData.full_name}
            onChange={handleChange}
            placeholder="e.g. Aarav Mehta"
            className="w-full px-4 py-3 rounded-xl editorial-input text-sm placeholder:text-slate-400"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-mono font-medium text-slate-700 dark:text-slate-300">
            Email Address <span className="text-[#0F6254] dark:text-emerald-400">*</span>
          </label>
          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="e.g. aarav@company.com"
            className="w-full px-4 py-3 rounded-xl editorial-input text-sm placeholder:text-slate-400"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-mono font-medium text-slate-700 dark:text-slate-300">
          Subject <span className="text-[#0F6254] dark:text-emerald-400">*</span>
        </label>
        <input
          type="text"
          name="subject"
          required
          value={formData.subject}
          onChange={handleChange}
          placeholder="e.g. AI Project Collaboration / Engineering Role"
          className="w-full px-4 py-3 rounded-xl editorial-input text-sm placeholder:text-slate-400"
        />
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-mono font-medium text-slate-700 dark:text-slate-300">
          Message <span className="text-[#0F6254] dark:text-emerald-400">*</span>
        </label>
        <textarea
          name="message"
          rows={5}
          required
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell me about your project, timeline, or question..."
          className="w-full px-4 py-3 rounded-xl editorial-input text-sm placeholder:text-slate-400 resize-y"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm text-white bg-[#0F6254] hover:bg-[#0B4D42] dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-slate-950 shadow-sm hover:shadow-md transition-all disabled:opacity-50 disabled:pointer-events-none"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Sending Message...</span>
          </>
        ) : (
          <>
            <span>Send Message</span>
            <Send className="w-4 h-4" />
          </>
        )}
      </button>
    </form>
  );
};
