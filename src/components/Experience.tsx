import { jobs, type Job } from '../data';
import { useInView } from '../hooks/useInView';

export function Experience() {
  return (
    <section id="experience" className="wrap section">
      <h2 className="heading">Experience</h2>
      <div className="mt-12 space-y-20 md:mt-16 md:space-y-28">
        {jobs.map((job) => (
          <JobEntry key={job.id} job={job} />
        ))}
      </div>
    </section>
  );
}

function JobEntry({ job }: { job: Job }) {
  return (
    <article id={job.id} className="grid scroll-mt-28 gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
      <div className="self-start lg:sticky lg:top-28">
        <h3 className="subheading">{job.company}</h3>
        <p className="mt-2 text-lg">{job.role}</p>
        <p className="mt-1 text-soft">
          {job.dates}, {job.mode.toLowerCase()}
        </p>
      </div>
      <div>
        <p className="max-w-[56ch] text-xl leading-relaxed md:text-2xl md:leading-relaxed">{job.summary}</p>
        <ul className="mt-8 space-y-5">
          {job.work.map((item) => (
            <li key={item.text} data-layer={item.layer} className="marked max-w-[68ch] leading-relaxed text-soft">
              {item.text}
            </li>
          ))}
        </ul>
        <Results results={job.results} />
        {job.note && <p className="mt-8 max-w-[68ch] leading-relaxed">{job.note}</p>}
      </div>
    </article>
  );
}

/** Solid bar: what is left. Outlined remainder: what was removed. */
function Results({ results }: { results: Job['results'] }) {
  const [ref, inView] = useInView<HTMLDListElement>();
  return (
    <dl ref={ref} className={`results ${inView ? 'is-in' : ''}`}>
      {results.map((r) => (
        <div key={r.label}>
          <dt>{r.label}</dt>
          <dd>
            <span className="result-bar" aria-hidden="true">
              <i style={{ width: `${100 - r.cut}%` }} />
            </span>
            <span className="text-soft">
              <strong className="font-semibold text-ink">{r.cut}% lower</strong> {r.how}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
