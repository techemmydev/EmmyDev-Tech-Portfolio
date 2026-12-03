import { useState } from "react";
import Section from "./Section";
import { profile } from "../data/portfolio";

const field =
  "w-full rounded-lg border border-slate-300 bg-white p-3 focus:border-accent focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:focus:border-accent-dark";

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");

    const formData = new FormData(form);
    formData.append("access_key", "e9c5c15d-a128-461b-8794-58c846829f33");
    formData.append("subject", "New portfolio message");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(Object.fromEntries(formData)),
      }).then((r) => r.json());

      if (res.success) {
        form.reset();
        setStatus("sent");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <Section id="contact">
      <div className="grid gap-10 md:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="mb-3 font-display text-3xl font-bold tracking-tight md:text-4xl">
            Let’s work together
          </h2>
          <p className="mb-5 text-slate-600 dark:text-slate-400">
            Open to full-time roles and freelance projects. Send a message and
            I’ll reply within two days.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={profile.github}
              className="rounded-lg border-2 border-slate-900 px-5 py-2.5 font-semibold dark:border-slate-100"
            >
              GitHub
            </a>
            <a
              href={profile.linkedin}
              className="rounded-lg border-2 border-slate-900 px-5 py-2.5 font-semibold dark:border-slate-100"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <form onSubmit={onSubmit} className="grid gap-4">
          <input
            name="name"
            required
            placeholder="Your name"
            className={field}
          />
          <input
            name="email"
            type="email"
            required
            placeholder="Your email"
            className={field}
          />
          <textarea
            name="message"
            required
            minLength={10}
            rows={5}
            placeholder="Your message"
            className={`${field} resize-none`}
          />
          <input
            type="checkbox"
            name="botcheck"
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
          />
          <button
            disabled={status === "sending"}
            className="rounded-lg bg-accent px-5 py-3 font-semibold text-white transition hover:brightness-110 disabled:opacity-60 dark:bg-accent-dark dark:text-slate-950"
          >
            {status === "sending" ? "Sending..." : "Send message"}
          </button>
          {status === "sent" && (
            <p
              role="status"
              className="font-semibold text-accent dark:text-accent-dark"
            >
              Your email was successfully sent. Thank you!
            </p>
          )}
          {status === "error" && (
            <p role="alert" className="text-red-600">
              Something went wrong. Please email {profile.email} instead.
            </p>
          )}
        </form>
      </div>
    </Section>
  );
}
