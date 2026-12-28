import { useState } from 'react';
import { Github, Send } from 'lucide-react';
import { submitContactMessage } from '../../services/api';

export default function ContactOverlay({ onJump }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await submitContactMessage(form);
      setStatus(`Message saved! Thanks ${form.name}, Subhro will reach out soon.`);
    } catch {
      setStatus(`Signal received locally from ${form.name}! (Connect backend to persist in MongoDB.)`);
    } finally {
      setSending(false);
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setStatus(''), 5500);
    }
  };

  return (
    <section className="absolute inset-0 z-20 flex items-center justify-center md:justify-end px-4 sm:px-10 lg:px-16 pt-20 pb-14 pointer-events-none">
      <div className="pointer-events-auto max-w-md w-full rounded-3xl bg-zinc-950/85 backdrop-blur-xl border border-emerald-500/30 p-6 sm:p-8 space-y-4 shadow-2xl">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[11px] font-mono text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>SIGNAL BEACON ONLINE &bull; ZONE 04</span>
          </div>
          <h2 className="text-2xl font-bold text-zinc-50">Let&apos;s Build Something Great</h2>
          <p className="text-xs text-zinc-400">
            Available for full-stack MERN-STACK roles, freelance builds, and AI integrations.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-2.5">
          <input
            type="text"
            required
            placeholder="Your Name"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className="w-full px-3.5 py-2 rounded-xl bg-zinc-900/90 border border-zinc-800 text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-emerald-400/70"
          />
          <input
            type="email"
            required
            placeholder="Your Email"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            className="w-full px-3.5 py-2 rounded-xl bg-zinc-900/90 border border-zinc-800 text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-emerald-400/70"
          />
          <textarea
            rows={3}
            required
            placeholder="Tell me about your project..."
            value={form.message}
            onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
            className="w-full px-3.5 py-2 rounded-xl bg-zinc-900/90 border border-zinc-800 text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-emerald-400/70 resize-none"
          />
          <div className="flex gap-2.5 pt-1">
            <button
              type="submit"
              disabled={sending}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-indigo-500 text-white font-semibold text-xs hover:brightness-110 transition cursor-pointer disabled:opacity-60"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{sending ? 'Sending...' : 'Send Signal'}</span>
            </button>
            <a
              href="https://github.com/subhro7264"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-700 text-zinc-200 text-xs font-medium hover:border-indigo-400 transition flex items-center gap-1.5"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
          </div>
          {status && <p className="text-[11px] font-mono text-emerald-400 pt-1">{status}</p>}
        </form>

        <button
          type="button"
          onClick={() => onJump(2)}
          className="text-[11px] font-mono text-zinc-400 hover:text-indigo-300 transition cursor-pointer"
        >
          &larr; Back to  Projects
        </button>
      </div>
    </section>
  );
}
