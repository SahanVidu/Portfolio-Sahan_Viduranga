import { Container } from "@/components/layout/container";
import { ProjectCard } from "@/components/projects/project-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { featuredProjects } from "@/data/projects";

export function ProjectsSection() {
  return (
    <section id="projects" className="border-b border-border py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="03 / Featured projects"
          title="Selected software work."
          description="Project collection. Detailed descriptions and verified links can be added as content becomes available."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
