import { useMemo, useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  Cpu,
  ExternalLink,
  FileSearch,
  Github,
  Layers,
  ShieldCheck,
  TrendingUp,
  X,
} from 'lucide-react';
import { PROJECTS, SKILL_PROJECT_MAP } from '../data/portfolio';

const FILTERS = ['All', 'Full-Stack', 'LLM & RAG', 'Security & Testing'];

function ProjectSchematic({ projectId }) {
  if (projectId === 'healthverse') {
    return (
      <div className="relative flex h-32 items-center justify-between gap-2 overflow-hidden rounded-xl border border-emerald-500/20 bg-emerald-950/20 px-4 py-3 dark:bg-emerald-950/25">
        <div className="flex flex-col gap-1.5">
          <span className="inline-flex items-center gap-1 rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-700 dark:text-emerald-300">
            <ShieldCheck className="h-3 w-3" /> Input + Output Guardrail
          </span>
          <span className="font-mono text-[10px] text-slate-600 dark:text-slate-400">
            OCR → FAISS RAG → AES-256-GCM
          </span>
          <span className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
            pytest fake-LLM deterministic suite
          </span>
        </div>
        {/* 90-day NumPy projection mini-curve */}
        <svg viewBox="0 0 120 56" className="h-14 w-28 shrink-0" aria-hidden="true">
          <path
            d="M4 46 C 28 42, 45 28, 66 26 C 85 24, 98 12, 116 8"
            fill="none"
            stroke="#10B981"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M4 46 C 28 42, 45 28, 66 26 C 85 24, 98 12, 116 8 L 116 54 L 4 54 Z"
            fill="url(#hvGrad)"
            opacity="0.22"
          />
          <circle cx="116" cy="8" r="3" fill="#34D399" />
          <defs>
            <linearGradient id="hvGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    );
  }

  if (projectId === 'spendsmart') {
    const bars = [26, 34, 29, 38, 31, 88, 33, 40];
    return (
      <div className="flex h-32 items-center justify-between gap-3 rounded-xl border border-amber-500/20 bg-amber-500/5 px-4 py-3 dark:bg-amber-950/15">
        <div className="flex flex-col gap-1.5">
          <span className="inline-flex items-center gap-1 rounded bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] font-medium text-amber-700 dark:text-amber-300">
            <TrendingUp className="h-3 w-3" /> Z-Score Anomaly Alert
          </span>
          <span className="font-mono text-[10px] text-slate-600 dark:text-slate-400">
            Flask REST + JWT + PostgreSQL
          </span>
          <span className="font-mono text-[10px] text-amber-600 dark:text-amber-400">
            z &gt; 2.0 outlier flagged (Pandas)
          </span>
        </div>
        <div className="flex h-16 items-end gap-1.5" aria-hidden="true">
          {bars.map((h, idx) => (
            <div
              key={idx}
              style={{ height: `${h}%` }}
              className={`w-2 rounded-t ${
                idx === 5
                  ? 'bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.55)]'
                  : 'bg-slate-300 dark:bg-slate-700'
              }`}
            />
          ))}
        </div>
      </div>
    );
  }

  if (projectId === 'rag-qa') {
    return (
      <div className="flex h-32 flex-col justify-center gap-2 rounded-xl border border-cyan-500/20 bg-cyan-500/5 px-4 py-3 dark:bg-cyan-950/15">
        <div className="flex items-center justify-between font-mono text-[10px] text-cyan-700 dark:text-cyan-300">
          <span className="inline-flex items-center gap-1 rounded bg-cyan-500/15 px-2 py-0.5 font-medium">
            <Cpu className="h-3 w-3" /> Vector Retrieval Pipeline
          </span>
          <span>Streamlit + CLI</span>
        </div>
        <div className="grid grid-cols-4 items-center gap-1.5 text-center font-mono text-[10px]">
          {['PDF Chunks', 'HF Embed', 'ChromaDB', 'Groq + Cite'].map((node) => (
            <div
              key={node}
              className="rounded-md border border-cyan-500/25 bg-white/70 px-1.5 py-1.5 text-slate-700 dark:bg-slate-900/80 dark:text-slate-200"
            >
              {node}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-32 items-center justify-between gap-3 rounded-xl border border-violet-500/20 bg-violet-500/5 px-4 py-3 dark:bg-violet-950/15">
      <div className="flex flex-col gap-1.5">
        <span className="inline-flex items-center gap-1 rounded bg-violet-500/15 px-2 py-0.5 font-mono text-[10px] font-medium text-violet-700 dark:text-violet-300">
          <FileSearch className="h-3 w-3" /> ATS Compatibility Engine
        </span>
        <span className="font-mono text-[10px] text-slate-600 dark:text-slate-400">
          pdfplumber → NLP Keyword Match
        </span>
        <span className="font-mono text-[10px] text-violet-600 dark:text-violet-400">
          Matched vs. Missing Skill Report
        </span>
      </div>
      <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-4 border-violet-500/30 border-t-violet-500 font-mono text-xs font-bold text-violet-600 dark:text-violet-300">
        ATS
      </div>
    </div>
  );
}

export default function ProjectsSection({
  activeSkill,
  onClearSkill,
  onSelectProject,
}) {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      const matchesCategory =
        activeFilter === 'All' || project.category.includes(activeFilter);
      if (!activeSkill) return matchesCategory;
      const mappedIds = SKILL_PROJECT_MAP[activeSkill] || [];
      return matchesCategory && mappedIds.includes(project.id);
    });
  }, [activeFilter, activeSkill]);

  return (
    <section id="projects" className="scroll-mt-20 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              <Layers className="h-3.5 w-3.5" />
              <span>Engineering Work</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Featured Systems & Projects
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
              End-to-end applications combining full-stack reliability, RAG pipelines, LLM guardrails, and statistical analytics.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  activeFilter === filter
                    ? 'bg-slate-900 text-white dark:bg-emerald-500 dark:text-slate-950'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {activeSkill && (
          <div className="mt-4 flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs text-emerald-800 dark:text-emerald-300">
            <span>
              Filtering projects using skill: <strong className="font-mono">{activeSkill}</strong>
            </span>
            <button
              type="button"
              onClick={onClearSkill}
              className="inline-flex items-center gap-1 rounded-md bg-emerald-500/20 px-2 py-0.5 font-medium hover:bg-emerald-500/30"
            >
              <X className="h-3 w-3" /> Clear
            </button>
          </div>
        )}

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/40 hover:shadow-lg dark:border-slate-800 dark:bg-[#0D1117]"
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                        {project.title}
                      </h3>
                      {project.featured && (
                        <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                          Featured
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                      {project.subtitle}
                    </p>
                  </div>

                  <span
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[11px] font-medium ${
                      project.status === 'Live Demo'
                        ? 'border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                        : 'border border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {project.status === 'Live Demo' && (
                      <Activity className="h-3 w-3 text-emerald-500" />
                    )}
                    {project.status}
                  </span>
                </div>

                {/* Custom Schematic */}
                <div className="mt-4">
                  <ProjectSchematic projectId={project.id} />
                </div>

                {/* Summary */}
                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.summary}
                </p>

                {/* Key Highlights (top 2 on card, full in modal) */}
                <ul className="mt-4 space-y-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {project.highlights.slice(0, 2).map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4 dark:border-slate-800/80">
                {/* Stack */}
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-emerald-500 dark:hover:text-slate-950"
                  >
                    <span>Inspect Architecture</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>

                  <div className="flex items-center gap-2">
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:text-white"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>Code</span>
                      </a>
                    )}
                    {project.links.demo && (
                      <a
                        href={project.links.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1.5 text-xs font-medium text-emerald-700 transition-colors hover:bg-emerald-500/20 dark:text-emerald-300"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 p-10 text-center dark:border-slate-800">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              No projects match this combined filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter('All');
                onClearSkill();
              }}
              className="mt-3 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
