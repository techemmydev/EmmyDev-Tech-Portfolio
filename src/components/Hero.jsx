import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import CountUp from "react-countup";
import { profile } from "../data/portfolio";

const rise = (i) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: i * 0.1, duration: 0.7 },
});

// ["Full-stack developer", 1500, "React and Node.js engineer", 1500, ...]
const roleSequence = profile.roles.flatMap((r) => [r, 1500]);

export default function Hero() {
  return (
    <div id="top" className="mx-auto max-w-5xl px-6 pb-12 pt-16">
      <div className="grid items-center gap-12 md:grid-cols-[1.1fr_.9fr]">
        <div>
          <motion.span
            {...rise(0)}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-3.5 py-1.5 text-sm font-medium dark:border-slate-800 dark:bg-slate-900"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-green-500 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-green-500" />
            </span>
            Available for new projects
          </motion.span>

          <motion.h1 {...rise(1)} className="mb-5 font-display text-5xl font-extrabold leading-[.98] tracking-tighter md:text-7xl">
            I build fast, reliable software.
          </motion.h1>

          <motion.p {...rise(2)} className="mb-4 min-h-[1.6em] font-mono text-xl text-accent dark:text-accent-dark">
            <TypeAnimation sequence={roleSequence} speed={50} deletionSpeed={70} repeat={Infinity} />
          </motion.p>

          <motion.p {...rise(3)} className="mb-8 max-w-[46ch] text-lg text-slate-600 dark:text-slate-400">
            {profile.intro}
          </motion.p>

          <motion.div {...rise(4)} className="flex flex-wrap gap-3">
            <a href="#projects" className="rounded-lg bg-accent px-6 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg dark:bg-accent-dark dark:text-slate-950">
              View my work
            </a>
            <a href="#contact" className="rounded-lg border-2 border-slate-900 px-6 py-3 font-semibold transition hover:-translate-y-0.5 dark:border-slate-100">
              Get in touch
            </a>
          </motion.div>
        </div>

        <motion.pre
          {...rise(3)}
          className="overflow-x-auto rounded-xl border border-slate-700 bg-slate-900 p-5 font-mono text-sm leading-7 text-slate-300 shadow-2xl shadow-accent/10 dark:bg-black/60"
        >
{`const developer = {
  name: "${profile.name}",
  role: "${profile.role}",
  location: "${profile.location}",
  stack: ["TypeScript", "React", "Node.js"],
  openToWork: true
};`}
        </motion.pre>
      </div>

      <dl className="mt-16 grid grid-cols-2 divide-slate-300 rounded-xl border border-slate-300 bg-white md:grid-cols-4 md:divide-x dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
        {profile.stats.map((s) => (
          <div key={s.label} className="p-6">
            <dd className="font-display text-4xl font-extrabold text-accent dark:text-accent-dark">
              <CountUp end={s.value} suffix={s.suffix} duration={1.5} enableScrollSpy scrollSpyOnce />
            </dd>
            <dt className="text-[15px] text-slate-600 dark:text-slate-400">{s.label}</dt>
          </div>
        ))}
      </dl>
    </div>
  );
}