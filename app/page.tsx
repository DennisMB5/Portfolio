import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import TerminalPanel from "@/components/TerminalPanel";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-16 md:pt-24">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-teal">
              backend · data · applied ml
            </p>
            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.1] text-ivory md:text-5xl">
              Dennis M B builds systems that turn raw data into
              <span className="text-signal"> decisions.</span>
            </h1>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted">
              Computer Science graduate from Bengaluru. I build backend
              services and data pipelines — from a ride-hailing backend at
              ZeroxPoint to retrieval-augmented search and predictive
              analytics pipelines.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/projects"
                className="rounded border border-signal bg-signal px-5 py-3 font-mono text-xs uppercase tracking-widest text-ink transition-opacity hover:opacity-90 focus-ring"
              >
                View projects
              </Link>
              <Link
                href="/resume/Dennis_MB_Resume.pdf"
                className="flex items-center gap-1.5 rounded border border-line px-5 py-3 font-mono text-xs uppercase tracking-widest text-ivory transition-colors hover:border-teal hover:text-teal focus-ring"
              >
                Resume <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>

          <TerminalPanel />
        </div>
      </section>

      <section className="border-t border-line/70 bg-surface2/30">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="mb-10 flex items-end justify-between">
            <h2 className="font-display text-2xl font-bold text-ivory">
              Selected work
            </h2>
            <Link
              href="/projects"
              className="font-mono text-xs uppercase tracking-widest text-muted hover:text-signal focus-ring"
            >
              all projects →
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {projects.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
