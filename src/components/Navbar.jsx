import { motion, useScroll } from "framer-motion";
import useTheme from "../hooks/useTheme";
import { profile } from "../data/portfolio";

const links = ["about", "projects", "skills", "reviews"];

export default function Navbar() {
  const [dark, toggle] = useTheme();
  const { scrollYProgress } = useScroll();
  return (
    <header className="sticky top-0 z-30 border-b border-slate-300 bg-slate-100/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <motion.div style={{ scaleX: scrollYProgress }} className="absolute left-0 top-0 h-[3px] w-full origin-left bg-accent dark:bg-accent-dark" />
      <div className="mx-auto flex h-[60px] max-w-5xl items-center justify-between px-6">
        <a href="#top" className="font-display text-xl font-extrabold tracking-tight">{profile.name}</a>
        <nav className="flex items-center gap-5 text-[15px]">
          {links.map((l) => (
            <a key={l} href={`#${l}`} className="hidden capitalize text-slate-600 transition hover:text-slate-900 md:block dark:text-slate-400 dark:hover:text-white">{l}</a>
          ))}
          <a href="#contact" className="text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">Contact</a>
          <button onClick={toggle} aria-label="Toggle dark mode" className="rounded-full border border-slate-300 px-3 py-1 text-sm dark:border-slate-700">
            {dark ? "Light" : "Dark"}
          </button>
        </nav>
      </div>
    </header>
  );
}
