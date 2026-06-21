import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export default function ProjectsPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-teal">
        04 builds
      </p>
      <h1 className="mt-4 font-display text-3xl font-bold text-ivory md:text-4xl">
        Projects & experience
      </h1>
      <p className="mt-4 max-w-lg text-[15px] text-muted">
        From a production ride-hailing backend to retrieval-augmented search
        and predictive analytics — each one below has a dedicated page with
        approach, stack, and my specific contribution.
      </p>

      <div className="mt-12 grid gap-5 sm:grid-cols-2">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </section>
  );
}
