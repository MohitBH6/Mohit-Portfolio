import { useEffect, useMemo, useState } from 'react';
import {
  Copy,
  FileText,
  Layers,
  Moon,
  Search,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolio';

export default function CommandPalette({
  open,
  onClose,
  theme,
  toggleTheme,
  onOpenResume,
  onSelectProject,
}) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const actions = useMemo(() => {
    const base = [
      {
        id: 'projects-section',
        label: 'Jump to Projects',
        hint: '#projects',
        icon: Layers,
        run: () => {
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'skills-section',
        label: 'Jump to Skills Matrix',
        hint: '#skills',
        icon: Terminal,
        run: () => {
          document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'resume-modal',
        label: 'Open Printable Resume',
        hint: 'ATS PDF View',
        icon: FileText,
        run: () => onOpenResume(),
      },
      {
        id: 'copy-email',
        label: `Copy Email (${PROFILE.email})`,
        hint: 'Clipboard',
        icon: Copy,
        run: () => {
          navigator.clipboard?.writeText(PROFILE.email);
        },
      },
      {
        id: 'toggle-theme',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
        hint: 'Appearance',
        icon: theme === 'dark' ? Sun : Moon,
        run: () => toggleTheme(),
      },
    ];

    const projectItems = PROJECTS.map((p) => ({
      id: `inspect-${p.id}`,
      label: `Inspect Architecture: ${p.title}`,
      hint: p.stack.slice(0, 3).join(' · '),
      icon: Layers,
      run: () => onSelectProject(p),
    }));

    return [...base, ...projectItems];
  }, [theme, toggleTheme, onOpenResume, onSelectProject]);

  const filtered = actions.filter((item) =>
    `${item.label} ${item.hint}`.toLowerCase().includes(query.toLowerCase())
  );

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/70 px-4 pt-24 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#0D1117]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sections, project architectures, or actions..."
            className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-white"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Close command palette"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  item.run();
                  onClose();
                }}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm text-slate-700 transition-colors hover:bg-emerald-500/10 hover:text-emerald-700 dark:text-slate-200 dark:hover:text-emerald-300"
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 text-emerald-500" />
                  <span>{item.label}</span>
                </span>
                <span className="font-mono text-[11px] text-slate-400">
                  {item.hint}
                </span>
              </button>
            );
          })}
          {filtered.length === 0 && (
            <div className="px-4 py-6 text-center text-xs text-slate-500">
              No matching commands.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
