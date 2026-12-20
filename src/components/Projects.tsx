import { useState } from 'react';
import { privateWork, projects, type Project } from '../data';
import { Path } from './Path';

export function Projects() {
  return (
    <section id="projects" className="wrap section">
      <h2 className="heading">Projects</h2>
      <div className="mt-12 space-y-24 md:mt-16 md:space-y-36">
        {projects.map((project) => (
          <ProjectEntry key={project.id} project={project} />
        ))}
      </div>

      <div className="mt-24 md:mt-36">
        <h3 className="subheading">Work I can describe but not link</h3>
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {privateWork.map((item) => (
            <article key={item.name} className="panel p-6 md:p-8">
              <h4 className="text-xl font-semibold">{item.name}</h4>
              <p className="mt-2 max-w-[52ch] leading-relaxed text-soft">{item.text}</p>
              <Path steps={item.path} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectEntry({ project }: { project: Project }) {
  return (
    <article id={project.id} className="scroll-mt-28">
      <div className="project-grid">
        <Screens project={project} />
        <div>
          <h3 className="subheading">{project.name}</h3>
          <p className="mt-3 text-xl leading-snug">{project.tagline}</p>
          <p className="mt-4 max-w-[60ch] leading-relaxed text-soft">{project.problem}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={project.live} target="_blank" rel="noreferrer" className="button button-solid">
              Open {project.name}
              <NewTab />
            </a>
            <a href={project.code} target="_blank" rel="noreferrer" className="button button-glass">
              View code
              <span className="sr-only"> for {project.name}</span>
              <NewTab />
            </a>
          </div>
        </div>
      </div>

      <div className="mt-12">
        <h4 className="text-lg font-semibold">{project.pathTitle}</h4>
        <Path steps={project.path} />
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-2 md:gap-16">
        <div>
          <h4 className="text-lg font-semibold">What it does</h4>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-soft marker:text-line">
            {project.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-semibold">My part</h4>
          <p className="mt-3 max-w-[52ch] leading-relaxed text-soft">{project.role}</p>
          <h4 className="mt-6 text-lg font-semibold">Built with</h4>
          <p className="mt-3 leading-relaxed text-soft">{project.stack.join(', ')}</p>
        </div>
      </div>
    </article>
  );
}

function NewTab() {
  return <span className="sr-only"> (opens in a new tab)</span>;
}

function Screens({ project }: { project: Project }) {
  const [index, setIndex] = useState(0);
  const shot = project.shots[index];
  return (
    <figure className="min-w-0">
      <div className="screen">
        <img
          key={shot.src}
          src={shot.src}
          srcSet={`${shot.small} 800w, ${shot.src} 1600w`}
          sizes="(min-width: 1280px) 700px, (min-width: 1024px) 55vw, 92vw"
          width={1600}
          height={1000}
          alt={shot.alt}
          loading="lazy"
          decoding="async"
        />
      </div>
      {project.shots.length > 1 && (
        <div className="mt-4 flex gap-2" role="group" aria-label={`${project.name} screenshots`}>
          {project.shots.map((s, i) => (
            <button key={s.label} type="button" className="switch" aria-pressed={i === index} onClick={() => setIndex(i)}>
              {s.label}
            </button>
          ))}
        </div>
      )}
    </figure>
  );
}
