import { motion } from "framer-motion";

export default function Section({ id, title, children }) {
  return (
    <section id={id} className="border-t border-slate-300 py-16 dark:border-slate-800">
      <div className="mx-auto max-w-5xl px-6">
        {title && <h2 className="mb-8 font-display text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}
