import { useState } from "react";
import Section from "./Section";
import { profile, reviews } from "../data/portfolio";

const field =
  "w-full rounded-lg border border-slate-300 bg-white p-3 focus:border-accent focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:focus:border-accent-dark";

function ReviewForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch(profile.formUrl, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <input type="hidden" name="_subject" value="New portfolio review" />
      <input name="name" required placeholder="Your name" className={field} />
      <input name="company" placeholder="Company (optional)" className={field} />
      <input name="email" type="email" required placeholder="Your email (not shown publicly)" className={field} />
      <textarea name="review" required minLength={20} rows={4} placeholder="Your review (at least 20 characters)" className={field} />
      <input name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" />
      <button disabled={status === "sending"} className="rounded-lg bg-accent px-5 py-3 font-semibold text-white transition hover:brightness-110 disabled:opacity-60 dark:bg-accent-dark dark:text-slate-950">
        {status === "sending" ? "Sending..." : "Submit review"}
      </button>
      {status === "sent" && <p role="status" className="text-green-600">Thank you! Your review will appear after approval.</p>}
      {status === "error" && <p role="alert" className="text-red-600">Something went wrong. Please try again.</p>}
    </form>
  );
}

export default function Reviews() {
  return (
    <Section id="reviews" title="Kind words">
      <div className="grid gap-5 md:grid-cols-2">
        {reviews.map((r) => (
          <figure key={r.name + r.date} className="rounded-xl border border-slate-300 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <blockquote className="mb-4 font-display text-xl font-medium leading-snug">“{r.text}”</blockquote>
            <figcaption className="text-sm text-slate-500">{r.name}{r.company && `, ${r.company}`}</figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-14 max-w-xl">
        <h3 className="mb-4 font-display text-xl font-bold">Worked with me? Leave a review</h3>
        <ReviewForm />
      </div>
    </Section>
  );
}
