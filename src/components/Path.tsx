import type { CSSProperties } from 'react';
import type { Step } from '../data';
import { useInView } from '../hooks/useInView';

/** A short waterfall of steps, coloured by the layer that does the work. */
export function Path({ steps }: { steps: Step[] }) {
  const [ref, inView] = useInView<HTMLOListElement>();
  return (
    <ol ref={ref} className={`path ${inView ? 'is-in' : ''}`} style={{ '--steps': steps.length } as CSSProperties}>
      {steps.map((step, i) => (
        <li key={step.text} data-layer={step.layer} style={{ '--i': i } as CSSProperties}>
          {step.text}
        </li>
      ))}
    </ol>
  );
}
