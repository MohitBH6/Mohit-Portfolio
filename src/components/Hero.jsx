import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Code2,
  Copy,
  FileText,
  Github,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const TERMINAL_RESPONSES = {
  whoami: [
    'Mohit Kumar — B.E. CSE (2023–2027), UIET Panjab University',
    'Focus: Full-Stack Engineering (React/Flask/PostgreSQL) + LLM/RAG Systems',
    'Status: Seeking Software Engineer / SDE roles',
  ],
  projects: [
    '[1] HealthVerse     — AI Health Coach (FAISS RAG, OCR, Guardrails, AES-256-GCM)',
    '[2] SpendSmart      — Personal Finance Platform (Flask, PostgreSQL, Z-Score)',
    '[3] RAG Doc Q&A     — Semantic PDF Search (LangChain, ChromaDB, Groq API)',
    '[4] Resume Analyzer — ATS Keyword & Skill Matcher (React, Flask, pdfplumber)',
  ],
  skills: [
    'Languages : C++, Python, JavaScript, SQL',
    'Backend   : Flask, REST APIs, JWT Auth, PostgreSQL',
    'Frontend  : HTML, CSS, React.js, Tailwind CSS, Vite',
    'LLM & AI  : Groq, RAG, LangChain, Guardrails, FAISS, ChromaDB, OCR',
    'Testing   : pytest (deterministic fake-LLM E2E suites), Pandas, NumPy',
  ],
  contact: [
    `Email    : ${PROFILE.email}`,
    `GitHub   : ${PROFILE.links.github}`,
    `LeetCode : ${PROFILE.links.leetcode}`,
    `Location : ${PROFILE.location}`,
  ],
  help: [
    'Available commands: whoami | projects | skills | contact | clear',
    'Tip: Click any quick-command chip below or type your own.',
  ],
};

export default function Hero({ onOpenResume }) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeTab, setActiveTab] = useState('console');
  const [cmdInput, setCmdInput] = useState('');
  const [history, setHistory] = useState([
    { cmd: 'whoami', output: TERMINAL_RESPONSES.whoami },
    { cmd: 'projects', output: TERMINAL_RESPONSES.projects },
  ]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const runCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'clear') {
      setHistory([]);
      setCmdInput('');
      return;
    }
    const output = TERMINAL_RESPONSES[cmd] || [
      `command not found: ${cmd}. Try: whoami, projects, skills, contact, clear`,
    ];
    setHistory((prev) => [...prev.slice(-4), { cmd, output }]);
    setCmdInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(cmdInput);
  };

  return (
    <section className="relative overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-24">
      {/* Subtle radial emerald glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl dark:bg-emerald-500/12"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Identity & CTA */}
          <div className="lg:col-span-7 animate-fade-up">
            <div className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>{PROFILE.availability}</span>
              <span className="text-emerald-500/60">•</span>
              <span className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300">
                <MapPin className="h-3 w-3" />
                {PROFILE.location}
              </span>
            </div>

            <h1 className="font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              {PROFILE.headline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              {PROFILE.subheadline}
            </p>

            {/* Primary Action Row */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-slate-800 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800"
              >
                <FileText className="h-4 w-4 text-emerald-500" />
                <span>View Resume</span>
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-xs font-medium text-slate-700 transition-colors hover:border-emerald-500/40 hover:text-emerald-700 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-300 dark:hover:text-emerald-300"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    <span>Copied email</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
            </div>

            {/* Social Links */}
            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500 dark:text-slate-400">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-slate-900 dark:hover:text-white"
              >
                <Github className="h-4 w-4" />
                <span>github.com/MohitBH6</span>
              </a>
              <span className="text-slate-300 dark:text-slate-700">/</span>
              <a
                href={PROFILE.links.leetcode}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-slate-900 dark:hover:text-white"
              >
                <Code2 className="h-4 w-4 text-amber-500" />
                <span>leetcode.com/u/mohitpegowal</span>
              </a>
            </div>

            {/* 4 Key Metrics Grid */}
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {PROFILE.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-slate-200/90 bg-white/80 p-3.5 shadow-2xs dark:border-slate-800/90 dark:bg-[#0D1117]/90"
                >
                  <div className="font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                    {metric.value}
                  </div>
                  <div className="mt-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    {metric.label}
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                    {metric.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive Engineering Console */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#0D1117] text-slate-200 shadow-xl dark:border-slate-800">
              {/* Window Top Bar */}
              <div className="flex items-center justify-between border-b border-slate-800 bg-[#131922] px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                </div>

                <div className="flex items-center gap-1 rounded-lg bg-[#090B0E] p-0.5 font-mono text-[11px]">
                  <button
                    type="button"
                    onClick={() => setActiveTab('console')}
                    className={`rounded-md px-2.5 py-1 transition-colors ${
                      activeTab === 'console'
                        ? 'bg-slate-800 text-emerald-400'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    shell
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('architecture')}
                    className={`rounded-md px-2.5 py-1 transition-colors ${
                      activeTab === 'architecture'
                        ? 'bg-slate-800 text-emerald-400'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    guardrails.py
                  </button>
                </div>
              </div>

              {activeTab === 'console' ? (
                <div className="flex h-[345px] flex-col justify-between p-4 font-mono text-xs">
                  <div className="space-y-3 overflow-y-auto pr-1">
                    <div className="flex items-center gap-1.5 text-slate-400">
                      <Terminal className="h-3.5 w-3.5 text-emerald-400" />
                      <span>mohit@uiet-cse:~$ interactive portfolio shell</span>
                    </div>

                    {history.map((entry, idx) => (
                      <div key={`${entry.cmd}-${idx}`} className="space-y-1">
                        <div className="text-emerald-400">
                          <span className="text-slate-500">$ </span>
                          {entry.cmd}
                        </div>
                        <div className="space-y-0.5 pl-3 text-slate-300">
                          {entry.output.map((line, i) => (
                            <div key={i} className="leading-relaxed">
                              {line}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 border-t border-slate-800/80 pt-3">
                    <div className="mb-2 flex flex-wrap gap-1.5">
                      {['whoami', 'projects', 'skills', 'contact', 'clear'].map((cmd) => (
                        <button
                          key={cmd}
                          type="button"
                          onClick={() => runCommand(cmd)}
                          className="rounded border border-slate-700/80 bg-slate-800/60 px-2 py-0.5 text-[11px] text-slate-300 transition-colors hover:border-emerald-500/50 hover:text-emerald-300"
                        >
                          {cmd}
                        </button>
                      ))}
                    </div>
                    <form onSubmit={handleSubmit} className="flex items-center gap-2">
                      <span className="text-emerald-400">$</span>
                      <input
                        type="text"
                        value={cmdInput}
                        onChange={(e) => setCmdInput(e.target.value)}
                        placeholder="Type a command (e.g. skills, help)..."
                        className="w-full bg-transparent text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none"
                      />
                    </form>
                  </div>
                </div>
              ) : (
                <div className="h-[345px] overflow-y-auto p-4 font-mono text-[11.5px] leading-relaxed">
                  <div className="mb-2 flex items-center gap-1.5 text-emerald-400">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span># Deterministic LLM + RAG Engineering Pattern</span>
                  </div>
                  <pre className="text-slate-300">
{`def generate_safe_guidance(user_id, query, lab_ctx):
    # 1. Input guardrail intercepts emergencies
    if safety_gate.is_emergency(query):
        return safety_gate.escalate()

    # 2. Vector retrieval (FAISS / ChromaDB)
    docs = retriever.search(query, k=4)
    prompt = build_grounded_prompt(query, docs, lab_ctx)

    # 3. Inference + output medical safety check
    raw = llm_client.complete(prompt)
    verified = safety_gate.filter_output(raw)

    # 4. Per-user isolation & AES-256-GCM at rest
    vault.save_encrypted(user_id, verified)
    return verified`}
                  </pre>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
