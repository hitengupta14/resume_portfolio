import { CareerTrace } from './CareerTrace';

export function Hero() {
  return (
    <section id="top" className="wrap pb-20 pt-28 md:pb-28">
      <h1 className="display text-[clamp(2.5rem,6.3vw,5.75rem)]">
        <span className="inline-block">I build software end to end,</span>{' '}
        <span className="inline-block">then I try to break it.</span>
      </h1>
      <div className="mt-7 flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
        <p className="max-w-[60ch] text-lg leading-relaxed text-soft">
          I’m Hiten Gupta, a software engineer with about five years across React interfaces, Node.js microservices and
          cloud deployments. At EXL I lead the architecture of an analytics platform and red team LLM agents.
        </p>
        <div className="flex shrink-0 flex-wrap gap-3">
          <a href="#projects" className="button button-solid">
            See projects
          </a>
          <a href="#contact" className="button button-glass">
            Contact me
          </a>
        </div>
      </div>
      <CareerTrace />
    </section>
  );
}
