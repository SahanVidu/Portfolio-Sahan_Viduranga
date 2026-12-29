import { Container } from "@/components/layout/container";
import { ProjectCard } from "@/components/projects/project-card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { featuredProjects } from "@/data/projects";

export function ProjectsSection() {
  return (
    <section id="projects" className="border-b border-border py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="03 / Featured projects"
            title="Selected software work."
            description="Project collection. Detailed descriptions and verified links can be added as content becomes available."
          />
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <Reveal key={project.id} delay={(index % 2) * 0.07} y={18}>
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
