import { Award, ExternalLink, GraduationCap, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, EDUCATION } from '../data/portfolio';

export default function CredentialsSection() {
  return (
    <section id="credentials" className="scroll-mt-20 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          <Trophy className="h-3.5 w-3.5" />
          <span>Education & Milestones</span>
        </div>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Academic Foundation & Achievements
        </h2>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Education Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0D1117] lg:col-span-5">
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <GraduationCap className="h-5 w-5" />
              </span>
              <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
                {EDUCATION.period}
              </span>
            </div>

            <h3 className="mt-5 font-display text-xl font-bold text-slate-900 dark:text-white">
              {EDUCATION.degree}
            </h3>
            <p className="mt-1.5 text-sm font-medium text-emerald-600 dark:text-emerald-400">
              {EDUCATION.institution}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {EDUCATION.location}
            </p>

            <div className="mt-6 border-t border-slate-100 pt-4 dark:border-slate-800">
              <div className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Core CS Coursework
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {['DSA', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks'].map(
                  (course) => (
                    <span
                      key={course}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                    >
                      {course}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Achievements Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {ACHIEVEMENTS.map((item, idx) => (
              <div
                key={item.title}
                className={`flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-emerald-500/40 dark:border-slate-800 dark:bg-[#0D1117] ${
                  idx === 0 ? 'sm:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-amber-700 dark:text-amber-300">
                      <Award className="h-3 w-3" />
                      {item.badge}
                    </span>

                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-slate-500 transition-colors hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400"
                      >
                        <span>Profile</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>

                  <h3 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {item.subtitle}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
