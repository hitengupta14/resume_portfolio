import { motion } from 'framer-motion';
import { personalInfo, summary } from '../data';

export function Hero() {
  return (
    <section
      id="about"
      className="md:sticky md:top-24 md:h-[calc(100vh-7rem)] md:flex md:flex-col md:justify-between md:py-4"
    >
      <div className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="glass-panel gradient-border relative overflow-hidden rounded-3xl p-6 shadow-xl md:p-8"
        >
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent opacity-70" />
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-cyan-300/80">
            Portfolio
          </p>
          <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl md:text-5xl">
            {personalInfo.name}
          </h1>
          <p className="mt-2 text-base font-medium text-cyan-300/90 md:text-lg">
            {personalInfo.title}
          </p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-200/90 md:text-base">
            {summary}
          </p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs text-slate-300/90">
            <span className="badge">{personalInfo.location}</span>
            <span className="badge">Open to roles & collaborations</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="glass-panel rounded-3xl p-4 text-xs text-slate-200/90"
        >
          <p className="font-semibold text-slate-100">Quick snapshot</p>
          <ul className="mt-2 space-y-1.5">
            <li>• Strong problem solving (active on LeetCode).</li>
            <li>• Experience building full‑stack web apps.</li>
            <li>• Comfortable with modern React & TypeScript.</li>
          </ul>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="mt-6 flex flex-wrap gap-3 text-xs text-slate-300"
      >
        <a
          href={`mailto:${personalInfo.email}`}
          className="pill border border-slate-700/80 bg-slate-900/70 hover:border-accent hover:bg-slate-900 text-slate-100 transition-colors"
        >
          <span className="mr-1.5 text-cyan-300">●</span>
          Email
        </a>
        <a
          href={personalInfo.linkedIn}
          target="_blank"
          rel="noreferrer"
          className="pill hover:bg-slate-800/90"
        >
          LinkedIn
        </a>
        <a
          href={personalInfo.github}
          target="_blank"
          rel="noreferrer"
          className="pill hover:bg-slate-800/90"
        >
          GitHub
        </a>
        <a
          href={personalInfo.leetcode}
          target="_blank"
          rel="noreferrer"
          className="pill hover:bg-slate-800/90"
        >
          LeetCode
        </a>
      </motion.div>
    </section>
  );
}


