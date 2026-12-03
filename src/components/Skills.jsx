import { useState } from "react";
import Section from "./Section";
import Chip from "./Chip";
import { skills, learning, certifications } from "../data/portfolio";

const LEVELS = { 3: "Expert", 2: "Advanced", 1: "Working" };
const filters = ["All levels", "Expert", "Advanced", "Working"];

export default function Skills() {
  const [f, setF] = useState("All levels");
  return (
    <Section id="skills" title="Skills">
      <p className="mb-5 max-w-[60ch] text-slate-600 dark:text-slate-400">
        Grouped by discipline. Filled dots show my level: three is expert, two is advanced, one is working knowledge.
      </p>
      <div className="mb-6 flex flex-wrap gap-2.5">
        {filters.map((x) => <Chip key={x} active={f === x} onClick={() => setF(x)}>{x}</Chip>)}
      </div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((g) => (
          <div key={g.group} className="rounded-xl border border-t-4 border-slate-300 border-t-accent bg-white p-5 dark:border-slate-800 dark:border-t-accent-dark dark:bg-slate-900">
            <div className="mb-2 flex items-baseline justify-between">
              <h3 className="font-display text-xl font-bold">{g.group}</h3>
              <small className="text-slate-500">{g.years}</small>
            </div>
            <ul>
              {g.items.map(([name, lvl]) => (
                <li key={name} className={`flex items-center justify-between gap-3 border-b border-slate-200 py-2 transition-opacity last:border-0 dark:border-slate-800 ${f !== "All levels" && LEVELS[lvl] !== f ? "opacity-20" : ""}`}>
                  <span>{name}</span>
                  <span className="flex gap-1" title={LEVELS[lvl]}>
                    {[1, 2, 3].map((n) => (
                      <i key={n} className={`block size-[9px] rounded-full ${n <= lvl ? "bg-accent dark:bg-accent-dark" : "bg-slate-300 dark:bg-slate-700"}`} />
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-slate-300 p-5 dark:border-slate-800">
          <h3 className="mb-3 font-display text-lg font-bold">Currently learning</h3>
          <div className="flex flex-wrap gap-2">
            {learning.map((l) => <span key={l} className="rounded-full border-2 border-accent px-3.5 py-1 text-[15px] font-medium text-accent dark:border-accent-dark dark:text-accent-dark">{l}</span>)}
          </div>
        </div>
        <div className="rounded-xl border border-slate-300 p-5 dark:border-slate-800">
          <h3 className="mb-3 font-display text-lg font-bold">Certifications</h3>
          <ul className="space-y-1 text-slate-600 dark:text-slate-400">{certifications.map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
      </div>
    </Section>
  );
}
