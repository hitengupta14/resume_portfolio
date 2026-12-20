import { skills } from '../data';

export function Skills() {
  return (
    <section id="skills" className="wrap section">
      <h2 className="heading">Skills</h2>
      <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-soft">
        Arranged the way a request travels, from the screen down to the model, with where I’ve used each layer.
      </p>
      <div className="mt-12 space-y-3">
        {skills.map((group) => (
          <div key={group.title} data-layer={group.layer} className="stack-row">
            <div>
              <h3 className="text-lg font-semibold">{group.title}</h3>
              <p className="mt-1 max-w-[34ch] text-[0.95rem] leading-relaxed text-soft">{group.context}</p>
            </div>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
