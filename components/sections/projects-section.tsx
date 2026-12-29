import { Container } from "@/components/layout/container";
import { ProjectCard } from "@/components/projects/project-card";
import { featuredProjects } from "@/data/projects";

export function ProjectsSection() {
  return (
    <section id="work" className="border-b border-line py-24 sm:py-32">
      <Container>
        <div className="mb-12 flex items-end justify-between gap-6">
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-muted">
              01 / Selected work
            </p>
            <h2 className="display-title text-4xl font-semibold sm:text-6xl">
              Featured projects
            </h2>
          </div>
          <p className="hidden max-w-xs text-sm leading-6 text-muted md:block">
            A growing collection of product-focused work.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
