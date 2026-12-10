import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectsSection from './components/ProjectsSection';
import ProjectModal from './components/ProjectModal';
import SkillsSection from './components/SkillsSection';
import CredentialsSection from './components/CredentialsSection';
import ContactSection from './components/ContactSection';
import ResumeModal from './components/ResumeModal';
import CommandPalette from './components/CommandPalette';
import { PROFILE } from './data/portfolio';

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [activeSkill, setActiveSkill] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-900 bg-grid-pattern transition-colors duration-200 dark:bg-[#090B0E] dark:text-slate-100">
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        onOpenPalette={() => setPaletteOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main>
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <ProjectsSection
          activeSkill={activeSkill}
          onClearSkill={() => setActiveSkill(null)}
          onSelectProject={setSelectedProject}
        />
        <SkillsSection
          activeSkill={activeSkill}
          onSelectSkill={setActiveSkill}
        />
        <CredentialsSection />
        <ContactSection />
      </main>

      <footer className="border-t border-slate-200/80 py-8 text-center text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6">
          <span>
            © {new Date().getFullYear()} {PROFILE.name}. Built with React, Vite & Tailwind CSS.
          </span>
          <span className="font-mono text-[11px]">
            Press <kbd className="rounded border border-slate-300 px-1.5 py-0.5 dark:border-slate-700">Ctrl</kbd> +{' '}
            <kbd className="rounded border border-slate-300 px-1.5 py-0.5 dark:border-slate-700">K</kbd> for command palette
          </span>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        theme={theme}
        toggleTheme={toggleTheme}
        onOpenResume={() => setResumeOpen(true)}
        onSelectProject={setSelectedProject}
      />
    </div>
  );
}
