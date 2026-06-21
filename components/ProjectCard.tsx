import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group relative block rounded-lg border border-line bg-surface/60 p-6 transition-all hover:-translate-y-1 hover:border-signal/60 hover:bg-surface focus-ring"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="font-mono text-2xl font-medium text-signal">
            {project.stat}
          </p>
          <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
            {project.statLabel}
          </p>
        </div>
        <ArrowUpRight
          size={20}
          className="text-muted transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-signal"
        />
      </div>

      <h3 className="mt-6 font-display text-xl font-bold text-ivory">
        {project.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        {project.tagline}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.stack.slice(0, 3).map((s) => (
          <span
            key={s}
            className="rounded border border-line px-2 py-1 font-mono text-[10px] text-muted"
          >
            {s}
          </span>
        ))}
      </div>
    </Link>
  );
}
