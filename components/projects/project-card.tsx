import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/project";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <article className="group rounded-[28px] border border-line bg-surface p-3 transition-transform duration-300 hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-foreground/[0.06]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,var(--accent),transparent_28%),linear-gradient(135deg,var(--surface),transparent)] opacity-80" />
        <span className="absolute left-5 top-5 font-mono text-xs text-muted">
          0{index + 1}
        </span>
        <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-line bg-background/70 p-5 backdrop-blur-md">
          <div className="mb-6 h-2 w-16 rounded-full bg-foreground/15" />
          <div className="grid grid-cols-3 gap-3">
            <div className="h-16 rounded-lg border border-line bg-surface" />
            <div className="h-16 rounded-lg border border-line bg-surface" />
            <div className="h-16 rounded-lg border border-line bg-surface" />
          </div>
        </div>
      </div>
      <div className="flex items-start justify-between gap-4 px-3 pb-3 pt-5">
        <div>
          <h3 className="text-xl font-semibold">{project.title}</h3>
          <p className="mt-2 text-sm text-muted">{project.description}</p>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
            {project.technologies.map((technology) => (
              <li
                key={technology}
                className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-muted"
              >
                {technology}
              </li>
            ))}
          </ul>
        </div>
        <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line transition-colors group-hover:bg-foreground group-hover:text-background">
          <ArrowUpRight size={16} />
        </span>
      </div>
    </article>
  );
}
