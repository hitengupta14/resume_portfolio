import { motion } from 'framer-motion';
import { achievements, education, experience, projects, skills } from '../data';

const sectionVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 }
};

export function Sections() {
  return (
    <div className="flex-1 space-y-10 md:space-y-12">
      <Section id="experience" title="Experience">
        <div className="space-y-4">
          {experience.map((item) => (
            <motion.article
              key={`${item.company}-${item.role}-${item.period}`}
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="glass-panel rounded-2xl p-4 md:p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold md:text-base">
                    {item.role}
                  </h3>
                  <p className="text-xs text-slate-300 md:text-sm">
                    {item.company} • {item.location}
                  </p>
                </div>
                <p className="text-xs text-slate-400">{item.period}</p>
              </div>
              <p className="mt-2 text-xs text-slate-200/90 md:text-sm">
                {item.description}
              </p>
              <ul className="mt-2 space-y-1.5 text-xs text-slate-300 md:text-sm">
                {item.highlights.map((h) => (
                  <li key={h}>• {h}</li>
                ))}
              </ul>
              {item.tech.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] text-slate-300">
                  {item.tech.map((t) => (
                    <span key={t} className="pill">
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </Section>

      <Section id="projects" title="Projects">
        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <motion.article
              key={project.name}
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="glass-panel gradient-border flex flex-col rounded-2xl p-4 md:p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-sm font-semibold md:text-base">
                  {project.name}
                </h3>
                <div className="flex gap-2 text-[11px] text-cyan-300">
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:underline"
                    >
                      Live
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:underline"
                    >
                      Code
                    </a>
                  )}
                </div>
              </div>
              <p className="mt-2 text-xs text-slate-200/90 md:text-sm">
                {project.description}
              </p>
              <ul className="mt-2 space-y-1.5 text-xs text-slate-300 md:text-sm">
                {project.highlights.map((h) => (
                  <li key={h}>• {h}</li>
                ))}
              </ul>
              <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] text-slate-300">
                {project.tech.map((t) => (
                  <span key={t} className="pill">
                    {t}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </Section>

      <Section id="skills" title="Skills">
        <div className="grid gap-4 md:grid-cols-2">
          {Object.entries(skills).map(([category, list]) => (
            <motion.div
              key={category}
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4 }}
              className="glass-panel rounded-2xl p-4 md:p-5"
            >
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-300">
                {category}
              </h3>
              <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] text-slate-200">
                {list.map((skill) => (
                  <span key={skill} className="pill">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section id="education" title="Education">
        <div className="space-y-4">
          {education.map((ed) => (
            <motion.article
              key={`${ed.school}-${ed.degree}`}
              variants={sectionVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="glass-panel rounded-2xl p-4 md:p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold md:text-base">
                    {ed.degree}
                  </h3>
                  <p className="text-xs text-slate-300 md:text-sm">
                    {ed.school} • {ed.location}
                  </p>
                </div>
                <p className="text-xs text-slate-400">{ed.period}</p>
              </div>
              <ul className="mt-2 space-y-1.5 text-xs text-slate-300 md:text-sm">
                {ed.details.map((d) => (
                  <li key={d}>• {d}</li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </Section>

      <Section id="contact" title="Highlights & Contact">
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="glass-panel rounded-2xl p-5 md:p-6"
        >
          <h3 className="text-sm font-semibold text-slate-100 md:text-base">
            Achievements & Highlights
          </h3>
          <ul className="mt-2 space-y-1.5 text-xs text-slate-300 md:text-sm">
            {achievements.map((a) => (
              <li key={a}>• {a}</li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-slate-300 md:text-sm">
            Want this portfolio to reflect your resume exactly? Edit the{' '}
            <code className="rounded bg-slate-800/80 px-1.5 py-0.5 text-[11px]">
              src/data.ts
            </code>{' '}
            file with your real roles, projects, and skills.
          </p>
        </motion.div>
      </Section>
    </div>
  );
}

type SectionProps = {
  id: string;
  title: string;
  children: React.ReactNode;
};

function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-28 space-y-4">
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.35 }}
        className="section-title"
      >
        {title}
      </motion.h2>
      {children}
    </section>
  );
}


