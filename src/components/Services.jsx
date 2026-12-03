import { motion } from "framer-motion";
import Section from "./Section";
import { services } from "../data/portfolio";

export default function Services() {
  return (
    <Section id="services" title="What I can do for you">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s) => (
          <motion.div key={s.title} whileHover={{ y: -6 }} className="rounded-xl border border-slate-300 bg-white p-6 transition-colors hover:border-accent dark:border-slate-800 dark:bg-slate-900 dark:hover:border-accent-dark">
            <h3 className="mb-2 font-display text-xl font-bold">{s.title}</h3>
            <p className="text-slate-600 dark:text-slate-400">{s.text}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
