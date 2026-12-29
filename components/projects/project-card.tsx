import { ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { TechnologyBadge } from "@/components/ui/technology-badge";
import type { Project } from "@/types/project";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  const content = (
    <>
      <div className="project-artwork relative h-44 overflow-hidden rounded-t-[11px] bg-surface sm:h-52">
        <div className="project-artwork-glow absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,var(--accent),transparent_28%),linear-gradient(135deg,var(--surface),var(--card))] opacity-90" />
        <span className="absolute left-5 top-5 font-mono text-xs text-muted">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="absolute inset-x-5 bottom-5 grid grid-cols-3 gap-2">
          {[0, 1, 2].map((item) => (
            <div
              key={item}
              className="h-12 rounded-md border border-border/80 bg-background/70 backdrop-blur-sm"
            />
          ))}
        </div>
      </div>
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl font-semibold">{project.title}</h3>
          {project.href ? (
            <ArrowUpRight className="size-5 shrink-0 text-accent" aria-hidden="true" />
          ) : null}
        </div>
        <p className="mt-3 text-sm leading-6 text-muted">{project.description}</p>
        {project.technologies.length > 0 ? (
          <div className="mt-5 flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <TechnologyBadge key={technology}>{technology}</TechnologyBadge>
            ))}
          </div>
        ) : null}
      </div>
    </>
  );

  return project.href ? (
    <Card as="a" href={project.href} interactive className="overflow-hidden">
      {content}
    </Card>
  ) : (
    <Card interactive className="overflow-hidden">
      {content}
    </Card>
  );
}
