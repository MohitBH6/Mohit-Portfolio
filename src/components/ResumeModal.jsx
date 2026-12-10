import { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import { ACHIEVEMENTS, EDUCATION, PROFILE, PROJECTS, SKILL_GROUPS } from '../data/portfolio';

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Mohit Kumar Resume Preview"
    >
      <div
        className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar (hidden during print) */}
        <div className="no-print sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-slate-50 px-6 py-3">
          <span className="font-mono text-xs font-semibold text-slate-600">
            ATS Resume Preview — {PROFILE.name}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="rounded-lg border border-slate-300 bg-white p-1.5 text-slate-600 hover:bg-slate-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable Document */}
        <div id="printable-resume" className="bg-white p-8 text-slate-900 sm:p-10">
          <div className="border-b border-slate-300 pb-4 text-center">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
              {PROFILE.name.toUpperCase()}
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              {PROFILE.location} | {PROFILE.phone} | {PROFILE.email}
            </p>
            <p className="mt-0.5 text-xs text-emerald-700">
              github.com/MohitBH6 | leetcode.com/u/mohitpegowal
            </p>
          </div>

          <section className="mt-4">
            <h3 className="border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-wider text-slate-800">
              Professional Summary
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
              {PROFILE.subheadline} Three live deployments and 200+ DSA problems solved. Seeking a Software Engineer / SDE role.
            </p>
          </section>

          <section className="mt-4">
            <h3 className="border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-wider text-slate-800">
              Technical Skills
            </h3>
            <div className="mt-1.5 space-y-1 text-xs text-slate-700">
              {SKILL_GROUPS.map((g) => (
                <div key={g.category}>
                  <strong className="text-slate-900">{g.category}:</strong>{' '}
                  {g.items.join(', ')}
                </div>
              ))}
            </div>
          </section>

          <section className="mt-4">
            <h3 className="border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-wider text-slate-800">
              Projects
            </h3>
            <div className="mt-2 space-y-3">
              {PROJECTS.map((proj) => (
                <div key={proj.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="text-xs font-bold text-slate-900">
                      {proj.title} — <span className="font-medium text-slate-700">{proj.subtitle}</span>
                    </div>
                    <div className="font-mono text-[10px] text-slate-500">
                      {proj.stack.slice(0, 6).join(', ')}
                    </div>
                  </div>
                  <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs text-slate-700">
                    {proj.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-4">
            <h3 className="border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-wider text-slate-800">
              Education
            </h3>
            <div className="mt-1.5 flex items-baseline justify-between text-xs">
              <div>
                <strong className="text-slate-900">{EDUCATION.degree}</strong>
                <div className="text-slate-700">{EDUCATION.institution}</div>
              </div>
              <span className="font-mono text-slate-600">{EDUCATION.period}</span>
            </div>
          </section>

          <section className="mt-4">
            <h3 className="border-b border-slate-200 pb-1 text-xs font-bold uppercase tracking-wider text-slate-800">
              Achievements
            </h3>
            <ul className="mt-1.5 list-disc space-y-0.5 pl-4 text-xs text-slate-700">
              {ACHIEVEMENTS.map((a) => (
                <li key={a.title}>
                  <strong>{a.title}</strong> ({a.subtitle}) — {a.description}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
