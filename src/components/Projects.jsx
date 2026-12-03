import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Section from "./Section";
import Chip from "./Chip";
import { projects } from "../data/portfolio";

const cats = ["All", ...new Set(projects.map((p) => p.category))];

export default function Projects() {
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState(null);
  const list = projects.filter((p) => cat === "All" || p.category === cat);

  return (
    <Section id="projects" title="Selected work">
      <div className="mb-5 flex flex-wrap gap-2.5">
        {cats.map((c) => (
          <Chip
            key={c}
            active={cat === c}
            onClick={() => {
              setCat(c);
              setOpen(null);
            }}
          >
            {c}
          </Chip>
        ))}
      </div>
      <div className="border-t border-slate-300 dark:border-slate-800">
        <AnimatePresence mode="popLayout">
          {list.map((p) => {
            const isOpen = open === p.title;
            return (
              <motion.div
                layout
                key={p.title}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="border-b border-slate-300 dark:border-slate-800"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : p.title)}
                  aria-expanded={isOpen}
                  className="group grid w-full cursor-pointer grid-cols-[1fr_28px] items-baseline gap-x-7 gap-y-2 py-6 text-left md:grid-cols-[220px_1fr_28px]"
                >
                  <h3 className="font-display text-[22px] font-bold transition group-hover:text-accent dark:group-hover:text-accent-dark">
                    {p.title}
                  </h3>
                  <p className="col-start-1 text-slate-600 md:col-start-2 dark:text-slate-400">
                    {p.description}
                  </p>
                  <span
                    aria-hidden
                    className={`col-start-2 row-start-1 justify-self-end text-2xl transition-transform md:col-start-3 ${isOpen ? "rotate-45" : ""}`}
                  >
                    +
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6 text-slate-600 md:pl-[248px] dark:text-slate-400">
                        <p>{p.details}</p>
                        <p className="my-2 text-sm font-medium text-accent dark:text-accent-dark">
                          {p.stack.join(" · ")}
                        </p>
                        <div className="flex gap-4 text-[15px] font-semibold">
                          {p.live && (
                            <a
                              className="underline"
                              href={p.live}
                              target="_blank"
                              rel="noreferrer"
                            >
                              Live demo
                            </a>
                          )}
                          {p.code && (
                            <a
                              className="underline"
                              href={p.code}
                              target="_blank"
                              rel="noreferrer"
                            >
                              Source code
                            </a>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </Section>
  );
}
