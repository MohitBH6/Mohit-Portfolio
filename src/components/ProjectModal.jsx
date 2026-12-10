import { useEffect } from 'react';
import { ArrowRight, ExternalLink, Github, Layers, ShieldCheck, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-[#0D1117] sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-600 dark:text-emerald-400">
              <Layers className="h-3.5 w-3.5" />
              <span>System Architecture Breakdown</span>
            </div>
            <h3
              id="project-modal-title"
              className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white"
            >
              {project.title}
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {project.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg border border-slate-200 p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {project.summary}
        </p>

        {/* Architecture Flow */}
        <div className="mt-6">
          <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Execution Pipeline
          </h4>
          <div className="mt-3 grid gap-3 sm:grid-cols-4">
            {project.architecture.pipeline.map((node, idx) => (
              <div
                key={node.step}
                className="relative rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/70"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                    0{idx + 1}
                  </span>
                  {idx < project.architecture.pipeline.length - 1 && (
                    <ArrowRight className="hidden h-3 w-3 text-slate-400 sm:block" />
                  )}
                </div>
                <div className="mt-1 font-display text-sm font-bold text-slate-900 dark:text-white">
                  {node.step}
                </div>
                <div className="mt-1 text-xs leading-snug text-slate-600 dark:text-slate-400">
                  {node.detail}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Key Metrics */}
        <div className="mt-6 grid grid-cols-3 gap-3">
          {project.architecture.metrics.map((m) => (
            <div
              key={m.k}
              className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3"
            >
              <div className="font-mono text-[10px] uppercase text-slate-500 dark:text-slate-400">
                {m.k}
              </div>
              <div className="mt-0.5 font-display text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                {m.v}
              </div>
            </div>
          ))}
        </div>

        {/* Full Engineering Highlights */}
        <div className="mt-6">
          <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Implementation Details
          </h4>
          <ul className="mt-3 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
            {project.highlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Stack */}
        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Footer Links */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
          <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
            {project.links.note}
          </span>
          <div className="flex items-center gap-2">
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            )}
            {project.links.demo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-500"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
