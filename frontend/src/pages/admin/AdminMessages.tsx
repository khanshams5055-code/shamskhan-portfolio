import React, { useState, useEffect } from 'react';
import {
  Mail, Trash2, CheckCircle2, Clock, Search, Eye,
  X, Reply, User, Calendar, AlertCircle
} from 'lucide-react';
import { ContactMessage } from '../../types';
import { messagesApi } from '../../services/api';

export const AdminMessages: React.FC = () => {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);
  const [unreadOnly, setUnreadOnly] = useState(false);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const loadMessages = async () => {
    setLoading(true);
    try {
      const data = await messagesApi.getMessages({
        unread_only: unreadOnly,
        search: search.trim() || undefined,
      });
      setMessages(data);
    } catch (err) {
      console.error('Failed to load messages', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMessages();
  }, [unreadOnly, search]);

  const handleOpenMessage = async (msg: ContactMessage) => {
    setSelectedMessage(msg);
    if (!msg.is_read) {
      try {
        await messagesApi.markReadStatus(msg.id, true);
        setMessages((prev) =>
          prev.map((m) => (m.id === msg.id ? { ...m, is_read: true } : m))
        );
      } catch (err) {
        console.error('Failed to mark read', err);
      }
    }
  };

  const handleToggleRead = async (msg: ContactMessage, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const updated = await messagesApi.markReadStatus(msg.id, !msg.is_read);
      setMessages((prev) => prev.map((m) => (m.id === msg.id ? updated : m)));
      if (selectedMessage?.id === msg.id) {
        setSelectedMessage(updated);
      }
    } catch (err) {
      alert('Failed to update message status');
    }
  };

  const handleDelete = async (id: number, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!window.confirm('Delete this message permanently?')) return;
    try {
      await messagesApi.deleteMessage(id);
      setMessages((prev) => prev.filter((m) => m.id !== id));
      if (selectedMessage?.id === id) {
        setSelectedMessage(null);
      }
    } catch (err) {
      alert('Failed to delete message');
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-mono text-emerald-400 mb-1">VISITOR INBOX</div>
          <h1 className="text-2xl sm:text-3xl font-black text-white font-mono">
            Messages & Inquiries
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            Communications and inquiries submitted through the public contact form.
          </p>
        </div>

        {/* Filter Toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setUnreadOnly(!unreadOnly)}
            className={`px-4 py-2 rounded-xl text-xs font-mono transition-all ${
              unreadOnly
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-glow-green-sm'
                : 'bg-white/5 text-slate-400 hover:text-white border border-white/5'
            }`}
          >
            {unreadOnly ? 'Showing Unread Only' : 'Show All Messages'}
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="rounded-2xl glass-panel p-4 border border-white/5 relative">
        <Search className="w-4 h-4 text-slate-500 absolute left-7 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter messages by sender, email address, subject, or keywords..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl glass-input text-white text-xs placeholder:text-slate-500"
        />
      </div>

      {/* Messages Layout: Table & Viewer Modal */}
      <div className="rounded-2xl glass-panel border border-white/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 bg-dark-900/80 text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                <th className="p-4">Sender</th>
                <th className="p-4">Subject</th>
                <th className="p-4">Date</th>
                <th className="p-4 text-center">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-xs font-mono">
              {loading ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-500">
                    Loading inbox messages...
                  </td>
                </tr>
              ) : messages.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-500">
                    No messages found.
                  </td>
                </tr>
              ) : (
                messages.map((msg) => (
                  <tr
                    key={msg.id}
                    onClick={() => handleOpenMessage(msg)}
                    className={`cursor-pointer transition-colors ${
                      !msg.is_read
                        ? 'bg-emerald-500/[0.04] hover:bg-emerald-500/[0.08]'
                        : 'hover:bg-white/[0.02]'
                    }`}
                  >
                    {/* Sender */}
                    <td className="p-4">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`w-2 h-2 rounded-full ${
                            !msg.is_read ? 'bg-emerald-400 animate-pulse' : 'bg-transparent'
                          }`}
                        />
                        <div>
                          <div className={`font-bold ${!msg.is_read ? 'text-white' : 'text-slate-300'}`}>
                            {msg.full_name}
                          </div>
                          <div className="text-[11px] text-slate-500">{msg.email}</div>
                        </div>
                      </div>
                    </td>

                    {/* Subject & Preview */}
                    <td className="p-4">
                      <div className="font-semibold text-white max-w-sm truncate">
                        {msg.subject}
                      </div>
                      <div className="text-[11px] text-slate-400 max-w-sm truncate">
                        {msg.message}
                      </div>
                    </td>

                    {/* Date */}
                    <td className="p-4 text-slate-400">
                      {new Date(msg.created_at).toLocaleDateString()}
                    </td>

                    {/* Status Badge */}
                    <td className="p-4 text-center">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] ${
                          !msg.is_read
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                            : 'bg-white/5 text-slate-500'
                        }`}
                      >
                        {msg.is_read ? 'Read' : 'New'}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={(e) => handleToggleRead(msg, e)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-white"
                        title={msg.is_read ? 'Mark Unread' : 'Mark Read'}
                      >
                        <CheckCircle2 className={`w-4 h-4 ${msg.is_read ? 'text-emerald-400' : ''}`} />
                      </button>
                      <button
                        onClick={(e) => handleDelete(msg.id, e)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400"
                        title="Delete Message"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Message Reader Modal */}
      {selectedMessage && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-dark-900 border border-white/10 rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative">
            <div className="flex items-start justify-between border-b border-white/5 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white font-mono">{selectedMessage.subject}</h3>
                <div className="text-xs text-slate-400 mt-1 flex items-center gap-3">
                  <span>From: <strong className="text-white">{selectedMessage.full_name}</strong></span>
                  <span>({selectedMessage.email})</span>
                  <span>{new Date(selectedMessage.created_at).toLocaleString()}</span>
                </div>
              </div>

              <button
                onClick={() => setSelectedMessage(null)}
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-dark-950/80 p-5 rounded-2xl border border-white/5 text-slate-200 text-sm whitespace-pre-wrap leading-relaxed max-h-96 overflow-y-auto">
              {selectedMessage.message}
            </div>

            <div className="flex items-center justify-between pt-2">
              <a
                href={`mailto:${selectedMessage.email}?subject=Re: ${encodeURIComponent(selectedMessage.subject)}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-semibold text-dark-950 bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 shadow-glow-green"
              >
                <Reply className="w-4 h-4" />
                <span>Reply via Email</span>
              </a>

              <button
                onClick={() => handleDelete(selectedMessage.id)}
                className="px-4 py-2 rounded-xl text-xs font-mono text-rose-400 hover:bg-rose-500/10 border border-rose-500/20"
              >
                Delete Message
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
