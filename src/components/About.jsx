import Section from "./Section";
import { profile } from "../data/portfolio";

export default function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid gap-10 md:grid-cols-2">
        <div className="space-y-4 text-slate-600 dark:text-slate-400">
          {profile.about.map((p) => <p key={p}>{p}</p>)}
        </div>
        <ul>
          {profile.facts.map(([k, v]) => (
            <li key={k} className="flex justify-between gap-4 border-b border-slate-300 py-3 dark:border-slate-800">
              <span className="text-slate-500">{k}</span>{v}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
