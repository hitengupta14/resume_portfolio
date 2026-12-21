import { useEffect, useRef, useState } from 'react';
import { person, sections } from '../data';
import { useActiveSection } from '../hooks/useActiveSection';
import { AskPanel } from './AskPanel';
import { ThemeToggle } from './ThemeToggle';

const ids = sections.map((s) => s.id);

export function Header() {
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      toggle.current?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  return (
    <header ref={header} className="site-header">
      <div className="header-bar">
        <a href="#top" className="px-2 py-2 font-semibold text-ink">
          {person.name}
        </a>
        <nav id="site-nav" aria-label="Main" className={`site-nav ${open ? 'is-open' : ''}`}>
          {sections.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? 'true' : undefined}
              onClick={() => setOpen(false)}
              className="nav-link"
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <AskPanel />
          <ThemeToggle />
          <button
            ref={toggle}
            type="button"
            className="icon-button md:hidden"
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label="Menu"
            onClick={() => setOpen(!open)}
          >
            <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d={open ? 'M5 5l10 10M15 5L5 15' : 'M3 6h14M3 13h9'} />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
