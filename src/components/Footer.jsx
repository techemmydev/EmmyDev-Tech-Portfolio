import { profile } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-slate-300 py-8 text-sm text-slate-500 dark:border-slate-800">
      <div className="mx-auto max-w-5xl px-6">© {new Date().getFullYear()} {profile.name}. All rights reserved.</div>
    </footer>
  );
}
