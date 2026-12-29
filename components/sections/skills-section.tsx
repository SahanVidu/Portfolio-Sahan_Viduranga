import { Container } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { TechnologyBadge } from "@/components/ui/technology-badge";
import { skillGroups } from "@/data/profile";

export function SkillsSection() {
  return (
    <section id="skills" className="content-section section-skills">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="02 / Skills"
            title="A focused full-spectrum skill set."
            description="Areas of study and interest across the software development lifecycle."
          />
        </Reveal>
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 0.055} y={14}>
              <Card className="card-lift h-full p-6">
                <h3 className="text-lg font-semibold">{group.title}</h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <TechnologyBadge key={item}>{item}</TechnologyBadge>
                  ))}
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
