import { projects } from "@/data/projects";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default function ProjectDetail({
  params,
}: {
  params: { slug: string };
}) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return notFound();

  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <Link
        href="/projects"
        className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-muted hover:text-signal focus-ring"
      >
        <ArrowLeft size={14} /> all projects
      </Link>

      <h1 className="mt-6 font-display text-3xl font-bold text-ivory md:text-4xl">
        {project.title}
      </h1>
      <p className="mt-3 text-[15px] text-muted">{project.tagline}</p>

      <div className="mt-8 rounded-lg border border-line bg-surface/70 p-5 font-mono text-[13px]">
        {project.logLines.map((l, i) => (
          <p key={i} className="text-teal/90">
            {l}
          </p>
        ))}
      </div>

      <p className="mt-10 text-[15px] leading-relaxed text-ivory/90">
        {project.description}
      </p>

      <div className="mt-10 grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="font-mono text-xs uppercase tracking-widest text-signal">
            The problem
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {project.problem}
          </p>
        </div>
        <div>
          <h2 className="font-mono text-xs uppercase tracking-widest text-signal">
            My contribution
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {project.contribution}
          </p>
        </div>
      </div>

      <div className="mt-10">
        <h2 className="font-mono text-xs uppercase tracking-widest text-signal">
          Approach
        </h2>
        <ul className="mt-4 space-y-2.5">
          {project.approach.map((step, i) => (
            <li key={i} className="flex gap-3 text-sm text-ivory/90">
              <span className="font-mono text-muted">
                {String(i + 1).padStart(2, "0")}
              </span>
              {step}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10">
        <h2 className="font-mono text-xs uppercase tracking-widest text-signal">
          Stack
        </h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <span
              key={s}
              className="rounded border border-line px-3 py-1.5 font-mono text-xs text-ivory/90"
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-12 inline-flex items-center gap-1.5 rounded border border-signal bg-signal px-5 py-3 font-mono text-xs uppercase tracking-widest text-ink hover:opacity-90 focus-ring"
      >
        View on GitHub <ArrowUpRight size={14} />
      </a>
    </article>
  );
}
