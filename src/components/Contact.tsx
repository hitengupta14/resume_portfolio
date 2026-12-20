import { useState } from 'react';
import { person } from '../data';

export function Contact() {
  const [status, setStatus] = useState('');

  async function copy() {
    try {
      await navigator.clipboard.writeText(person.email);
      setStatus('Email address copied.');
    } catch {
      setStatus('Copying is blocked in this browser. Select the address above instead.');
    }
  }

  return (
    <section id="contact" className="wrap pb-10 pt-24 md:pt-36">
      <h2 className="heading">Contact</h2>
      <p className="mt-5 max-w-[52ch] text-lg leading-relaxed text-soft">
        Write to me about a role, a collaboration or a problem you’re working through. I’m based in {person.location}.
      </p>
      <a href={`mailto:${person.email}`} className="email-link">
        {person.email}
      </a>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <a href={`mailto:${person.email}`} className="button button-solid">
          Send an email
        </a>
        <button type="button" onClick={copy} className="button button-glass">
          Copy address
        </button>
        <span role="status" className="text-soft">
          {status}
        </span>
      </div>
      <footer className="mt-24 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-line pt-8 text-soft">
        <p>© {new Date(__BUILD_TIME__).getUTCFullYear()} {person.name}</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {person.links.map((link) => (
            <li key={link.label}>
              <a href={link.href} target="_blank" rel="noreferrer" className="text-link">
                {link.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </section>
  );
}
