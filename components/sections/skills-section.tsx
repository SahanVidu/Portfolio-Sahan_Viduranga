import { Container } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { TechnologyBadge } from "@/components/ui/technology-badge";
import { skillGroups } from "@/data/profile";

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-border py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="02 / Skills"
          title="A focused full-spectrum skill set."
          description="Areas of study and interest across the software development lifecycle."
        />
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <Card key={group.title} className="p-6">
              <h3 className="text-lg font-semibold">{group.title}</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <TechnologyBadge key={item}>{item}</TechnologyBadge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
