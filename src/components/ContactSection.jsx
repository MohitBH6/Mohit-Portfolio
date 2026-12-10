import { useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  Github,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copiedField, setCopiedField] = useState(null);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });

  const copyValue = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const openMailtoFallback = () => {
    const subject = encodeURIComponent(
      `[Portfolio Inquiry] Message from ${name || 'Recruiter / Visitor'}`
    );
    const body = encodeURIComponent(
      `Hi Mohit,\n\n${message}\n\nBest,\n${name}\nReply-to: ${senderEmail}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus({ type: '', text: '' });

    try {
      const useWeb3Forms = Boolean(PROFILE.web3formsAccessKey);
      const endpoint = useWeb3Forms
        ? 'https://api.web3forms.com/submit'
        : `https://formsubmit.co/ajax/${PROFILE.email}`;

      const payload = useWeb3Forms
        ? {
            access_key: PROFILE.web3formsAccessKey,
            subject: `[Portfolio Inquiry] Message from ${name}`,
            from_name: name,
            email: senderEmail,
            replyto: senderEmail,
            message,
          }
        : {
            name,
            email: senderEmail,
            message,
            _subject: `[Portfolio Inquiry] Message from ${name}`,
            _replyto: senderEmail,
            _template: 'table',
          };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || data.success === false || data.success === 'false') {
        throw new Error(data.message || 'Submission failed');
      }

      setStatus({
        type: 'success',
        text: `Message delivered to ${PROFILE.email}!`,
      });
      setName('');
      setSenderEmail('');
      setMessage('');
    } catch {
      openMailtoFallback();
      setStatus({
        type: 'info',
        text: 'Direct submit blocked here — opened your email client as fallback.',
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-slate-200/80 bg-slate-50/70 py-14 dark:border-slate-800/80 dark:bg-[#0B0E14] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Direct Channels */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              <Mail className="h-3.5 w-3.5" />
              <span>Get in Touch</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Let&apos;s build something reliable.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Open to Software Engineer / SDE internships and full-time 2027 new-grad roles, as well as full-stack & LLM/RAG collaborations.
            </p>

            <div className="mt-6 space-y-3">
              {/* Email */}
              <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-[#0D1117]">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3 text-sm font-medium text-slate-800 hover:text-emerald-600 dark:text-slate-200 dark:hover:text-emerald-400"
                >
                  <Mail className="h-4 w-4 text-emerald-500" />
                  <span className="font-mono text-xs sm:text-sm">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => copyValue('email', PROFILE.email)}
                  className="rounded-md p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                  aria-label="Copy email address"
                >
                  {copiedField === 'email' ? (
                    <Check className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* Phone */}
              <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-[#0D1117]">
                <a
                  href={`tel:${PROFILE.phone}`}
                  className="flex items-center gap-3 text-sm font-medium text-slate-800 hover:text-emerald-600 dark:text-slate-200 dark:hover:text-emerald-400"
                >
                  <Phone className="h-4 w-4 text-emerald-500" />
                  <span className="font-mono text-xs sm:text-sm">{PROFILE.phone}</span>
                </a>
                <button
                  type="button"
                  onClick={() => copyValue('phone', PROFILE.phone)}
                  className="rounded-md p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                  aria-label="Copy phone number"
                >
                  {copiedField === 'phone' ? (
                    <Check className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* Location & Socials */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-600 dark:border-slate-800 dark:bg-[#0D1117] dark:text-slate-300">
                  <MapPin className="h-3.5 w-3.5 text-emerald-500" />
                  {PROFILE.location}
                </span>
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-emerald-500/40 dark:border-slate-800 dark:bg-[#0D1117] dark:text-slate-200"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub
                </a>
                <a
                  href={PROFILE.links.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-emerald-500/40 dark:border-slate-800 dark:bg-[#0D1117] dark:text-slate-200"
                >
                  <Code2 className="h-3.5 w-3.5 text-amber-500" />
                  LeetCode
                </a>
              </div>
            </div>
          </div>

          {/* Quick Message Composer */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0D1117]"
            >
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Send a Quick Note
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Delivers directly to {PROFILE.email} — no email app needed.
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs text-slate-600 dark:text-slate-400"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ananya Sharma"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900/70 dark:text-white"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs text-slate-600 dark:text-slate-400"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900/70 dark:text-white"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs text-slate-600 dark:text-slate-400"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share role details, interview timeline, or project ideas..."
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900/70 dark:text-white"
                />
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {sending ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
                {status.text && (
                  <span
                    className={`font-mono text-xs ${
                      status.type === 'success'
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-amber-600 dark:text-amber-400'
                    }`}
                  >
                    {status.text}
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
