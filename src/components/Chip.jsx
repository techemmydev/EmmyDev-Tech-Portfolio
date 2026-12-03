export default function Chip({ active, children, ...props }) {
  return (
    <button
      aria-pressed={active}
      {...props}
      className={`rounded-full border-2 px-[18px] py-2 text-[15px] font-medium transition ${
        active
          ? "border-accent bg-accent text-white dark:border-accent-dark dark:bg-accent-dark dark:text-slate-950"
          : "border-slate-300 hover:border-accent dark:border-slate-700 dark:hover:border-accent-dark"
      }`}
    >
      {children}
    </button>
  );
}
