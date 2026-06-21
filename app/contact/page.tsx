"use client";

import { Mail, Github, Linkedin } from "lucide-react";

export default function Contact() {
  return (
    <section className="mx-auto max-w-2xl px-6 py-20">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-teal">
        contact
      </p>
      <h1 className="mt-4 font-display text-3xl font-bold text-ivory md:text-4xl">
        Let's talk.
      </h1>
      <p className="mt-4 text-[15px] text-muted">
        Open to SDE, data analyst, and applied ML roles. The fastest way to
        reach me is email — I'll usually reply within a day.
      </p>

      <form
        action="https://formspree.io/f/mnjkaqgo"
        method="POST"
        className="mt-10 space-y-5"
      >
        <div>
          <label className="font-mono text-xs uppercase tracking-widest text-muted">
            Name
          </label>
          <input
            type="text"
            name="name"
            required
            className="mt-2 w-full rounded border border-line bg-surface px-4 py-3 text-sm text-ivory outline-none focus-ring"
          />
        </div>
        <div>
          <label className="font-mono text-xs uppercase tracking-widest text-muted">
            Email
          </label>
          <input
            type="email"
            name="email"
            required
            className="mt-2 w-full rounded border border-line bg-surface px-4 py-3 text-sm text-ivory outline-none focus-ring"
          />
        </div>
        <div>
          <label className="font-mono text-xs uppercase tracking-widest text-muted">
            Message
          </label>
          <textarea
            name="message"
            required
            rows={5}
            className="mt-2 w-full rounded border border-line bg-surface px-4 py-3 text-sm text-ivory outline-none focus-ring"
          />
        </div>
        <button
          type="submit"
          className="rounded border border-signal bg-signal px-6 py-3 font-mono text-xs uppercase tracking-widest text-ink hover:opacity-90 focus-ring"
        >
          Send message
        </button>
      </form>

      <div className="mt-14 flex gap-6 border-t border-line pt-8">
        <a
          href="mailto:mbdennis555@gmail.com"
          className="flex items-center gap-2 font-mono text-xs text-muted hover:text-signal focus-ring"
        >
          <Mail size={16} /> email
        </a>
        <a
          href="https://github.com/DennisMB5"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 font-mono text-xs text-muted hover:text-signal focus-ring"
        >
          <Github size={16} /> github
        </a>
        <a
          href="https://www.linkedin.com/in/dennis-m-b-abc5/"
          className="flex items-center gap-2 font-mono text-xs text-muted hover:text-signal focus-ring"
        >
          <Linkedin size={16} /> linkedin
        </a>
      </div>
    </section>
  );
}
