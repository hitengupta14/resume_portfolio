export function About() {
  return (
    <section id="about" className="wrap section">
      <h2 className="heading">About</h2>
      <div className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-20">
        <div className="max-w-[62ch] space-y-5 text-lg leading-relaxed">
          <p>
            I started at SourceFuse in January 2022, while finishing my degree, and spent three and a half years there
            on enterprise projects. I worked on the Angular and React frontends, the Node.js services behind them, and
            the pipelines that shipped both.
          </p>
          <p>
            At EXL the scope widened. I lead the architecture of CXLoop, and I work on a newer question: how do you know
            an LLM agent is safe and useful before people depend on it? My part of the answer is attacking it on
            purpose, tracing what it does and scoring how it responds.
          </p>
          <p className="text-soft">
            When I want to evaluate a tool, I build something small that works. Outside my job, that habit turned into
            GuideMeCoach and an online Ludo game.
          </p>
        </div>
        <dl className="facts">
          <div>
            <dt>Education</dt>
            <dd>
              B.Tech, Computer Science and Engineering
              <span>Thapar Institute of Engineering &amp; Technology, Patiala, 2018 to 2022</span>
            </dd>
          </div>
          <div>
            <dt>Recognition</dt>
            <dd>
              Top Performer, Q3 2024
              <span>For delivering two projects ahead of schedule with no post-deployment issues</span>
            </dd>
          </div>
          <div>
            <dt>Ways of working</dt>
            <dd>
              Agile and Scrum, unit testing, design patterns
              <span>With product, QA and DevOps teams, including sprint planning and backlog grooming</span>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
