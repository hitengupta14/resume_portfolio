import { ReactNode } from 'react';
import { personalInfo } from '../data';

type LayoutProps = {
  children: ReactNode;
};

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900 text-slate-50">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -left-24 top-[-10rem] h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute right-[-6rem] top-40 h-96 w-96 rounded-full bg-fuchsia-500/10 blur-[120px]" />
      </div>
      <header className="sticky top-0 z-20 border-b border-slate-800/60 bg-slate-950/80 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-cyan-400 to-sky-500 text-sm font-semibold shadow-glow-accent">
              HG
            </div>
            <div>
              <div className="text-sm font-semibold tracking-tight">
                {personalInfo.name}
              </div>
              <div className="text-xs text-slate-400">{personalInfo.title}</div>
            </div>
          </div>
          <div className="hidden gap-6 text-xs md:flex">
            {['about', 'experience', 'projects', 'skills', 'education', 'contact'].map(
              (id) => (
                <button
                  key={id}
                  className="nav-link capitalize"
                  onClick={() => {
                    const el = document.getElementById(id);
                    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                >
                  {id}
                </button>
              )
            )}
          </div>
        </nav>
      </header>
      <main className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-10 md:flex-row md:gap-10 md:px-6 md:py-14">
        {children}
      </main>
      <footer className="border-t border-slate-800/60 bg-slate-950/80">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 text-xs text-slate-500 md:flex-row md:items-center md:justify-between md:px-6">
          <span>© {new Date().getFullYear()} {personalInfo.name}</span>
          <span className="text-slate-600">
            Designed & built with React, Vite, Tailwind CSS, and Framer Motion.
          </span>
        </div>
      </footer>
    </div>
  );
}


