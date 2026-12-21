import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from 'react';
import { answer, suggestions, type Answer } from '../chat';

type Message = { from: 'you' | 'site'; text: string; links?: Answer['links'] };

const welcome: Message = {
  from: 'site',
  text: 'Ask about Hiten’s experience, projects, skills or how to get in touch. Answers come only from this site’s content.',
};

export function AskPanel() {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<Message[]>([welcome]);
  const [draft, setDraft] = useState('');

  useEffect(() => {
    const el = log.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages]);

  function open() {
    dialog.current?.showModal();
    input.current?.focus();
  }

  function ask(question: string) {
    const q = question.trim();
    if (!q) return;
    setMessages((m) => [...m, { from: 'you', text: q }, { from: 'site', ...answer(q) }]);
    setDraft('');
    input.current?.focus();
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    ask(draft);
  }

  function follow(e: MouseEvent<HTMLAnchorElement>, href: string) {
    if (!href.startsWith('#')) return;
    // Close first: closing returns focus to the Ask button, which would cancel a scroll already under way.
    e.preventDefault();
    dialog.current?.close();
    requestAnimationFrame(() => {
      document.getElementById(href.slice(1))?.scrollIntoView();
      history.pushState(null, '', href);
    });
  }

  const asked = new Set(messages.filter((m) => m.from === 'you').map((m) => m.text));
  const remaining = suggestions.filter((s) => !asked.has(s)).slice(0, 3);

  return (
    <>
      <button type="button" className="ask-button" onClick={open} aria-haspopup="dialog">
        Ask
        <span className="sr-only"> about Hiten</span>
      </button>
      <dialog
        ref={dialog}
        className="ask-panel"
        aria-labelledby="ask-title"
        onClick={(e) => {
          // A click on the backdrop lands on the dialog element itself.
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div className="ask-inner">
          <div className="ask-head">
            <h2 id="ask-title" className="font-semibold">
              Ask about Hiten
            </h2>
            <button type="button" className="icon-button" aria-label="Close" onClick={() => dialog.current?.close()}>
              <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <path d="M5 5l10 10M15 5L5 15" />
              </svg>
            </button>
          </div>

          <div ref={log} className="ask-log" role="log" aria-live="polite" aria-label="Conversation">
            {messages.map((m, i) => (
              <div key={i} className={`ask-message is-${m.from}`}>
                <span className="sr-only">{m.from === 'you' ? 'You: ' : 'Answer: '}</span>
                <p>{m.text}</p>
                {m.links && (
                  <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                    {m.links.map((l) => {
                      const external = l.href.startsWith('http');
                      return (
                        <li key={l.href}>
                          <a
                            href={l.href}
                            className="text-link"
                            onClick={(e) => follow(e, l.href)}
                            {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                          >
                            {l.label}
                            {external && <span className="sr-only"> (opens in a new tab)</span>}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            ))}
          </div>

          {remaining.length > 0 && (
            <div className="ask-suggestions" role="group" aria-label="Suggested questions">
              {remaining.map((s) => (
                <button key={s} type="button" onClick={() => ask(s)}>
                  {s}
                </button>
              ))}
            </div>
          )}

          <form className="ask-form" onSubmit={submit}>
            <label htmlFor="ask-input" className="sr-only">
              Your question
            </label>
            <input
              ref={input}
              id="ask-input"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Ask a question"
              autoComplete="off"
              maxLength={200}
            />
            <button type="submit" className="button button-solid" disabled={!draft.trim()}>
              Ask
            </button>
          </form>
        </div>
      </dialog>
    </>
  );
}
