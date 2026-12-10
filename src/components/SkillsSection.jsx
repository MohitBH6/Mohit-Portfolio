import { Cpu, MousePointerClick } from 'lucide-react';
import { SKILL_GROUPS, SKILL_PROJECT_MAP } from '../data/portfolio';

export default function SkillsSection({ activeSkill, onSelectSkill }) {
  return (
    <section
      id="skills"
      className="scroll-mt-20 border-y border-slate-200/80 bg-slate-50/70 py-14 dark:border-slate-800/80 dark:bg-[#0B0E14] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              <Cpu className="h-3.5 w-3.5" />
              <span>Technical Matrix</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Skills & Engineering Stack
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
              Click any mapped skill below to filter the featured projects that use it in production.
            </p>
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
            <MousePointerClick className="h-3.5 w-3.5 text-emerald-500" />
            <span>Interactive skill filter</span>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0D1117]"
            >
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {group.category}
              </h3>

              <div className="mt-3.5 flex flex-wrap gap-2">
                {group.items.map((skill) => {
                  const linkedCount = (SKILL_PROJECT_MAP[skill] || []).length;
                  const isActive = activeSkill === skill;

                  return (
                    <button
                      key={skill}
                      type="button"
                      disabled={linkedCount === 0}
                      onClick={() => {
                        if (linkedCount === 0) return;
                        onSelectSkill(isActive ? null : skill);
                        if (!isActive) {
                          document
                            .getElementById('projects')
                            ?.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-all ${
                        isActive
                          ? 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                          : linkedCount > 0
                          ? 'border-slate-200 bg-slate-50 text-slate-800 hover:border-emerald-500/50 hover:text-emerald-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-emerald-500/50 dark:hover:text-emerald-300'
                          : 'cursor-default border-slate-200/70 bg-slate-50/50 text-slate-600 dark:border-slate-800/70 dark:bg-slate-900/40 dark:text-slate-400'
                      }`}
                    >
                      <span>{skill}</span>
                      {linkedCount > 0 && (
                        <span className="rounded bg-slate-200/80 px-1 font-mono text-[10px] text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                          {linkedCount}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
