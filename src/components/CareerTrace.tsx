import { useEffect, useState } from 'react';
import { layerOrder, layers, timeline } from '../data';
import { Strands } from './Strands';

const start = Date.parse(timeline[0].start);
const firstYear = new Date(start).getUTCFullYear() + 1;

export function CareerTrace() {
  const [now, setNow] = useState(__BUILD_TIME__);
  const [selectedId, setSelectedId] = useState('exl');
  useEffect(() => setNow(Date.now()), []);

  const at = (time: number) => ((time - start) / (now - start)) * 100;
  const years = Array.from({ length: new Date(now).getUTCFullYear() - firstYear + 1 }, (_, i) => firstYear + i);
  const selected = timeline.find((s) => s.id === selectedId)!;

  return (
    <div className="trace">
      <div className="trace-axis" aria-hidden="true">
        {years.map((year) => (
          <span key={year} style={{ left: `${at(Date.UTC(year, 0, 1))}%` }}>
            {year}
          </span>
        ))}
      </div>
      <div className="trace-rows" role="group" aria-label="Career timeline. Choose an entry to read about it.">
        <div className="trace-grid" aria-hidden="true">
          {years.map((year) => (
            <span key={year} style={{ left: `${at(Date.UTC(year, 0, 1))}%` }} />
          ))}
          <b />
        </div>
        {timeline.map((span) => {
          const left = at(Date.parse(span.start));
          const right = span.end ? at(Date.parse(span.end)) : 100;
          return (
            <button key={span.id} type="button" className="trace-row" aria-pressed={span.id === selectedId} onClick={() => setSelectedId(span.id)}>
              <span className="trace-label">
                <strong>{span.name}</strong>
                <span>{span.role}</span>
              </span>
              <span className="trace-plot">
                <span className="trace-span" style={{ left: `${left}%`, width: `${right - left}%` }}>
                  <Strands layers={span.layers} />
                </span>
              </span>
            </button>
          );
        })}
      </div>
      <div className="trace-foot">
        <p aria-live="polite" className="max-w-[58ch]">
          <span className="text-ink">
            {selected.name}, {selected.dates}.
          </span>{' '}
          {selected.detail}{' '}
          <a href={selected.link.href} className="text-link">
            {selected.link.label}
          </a>
        </p>
        <ul className="legend" aria-label="Strand colours">
          {layerOrder.map((l) => (
            <li key={l} data-layer={l} className={selected.layers.includes(l) ? '' : 'is-off'}>
              {layers[l]}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
