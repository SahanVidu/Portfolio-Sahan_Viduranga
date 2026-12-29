import { Braces, Cpu, GraduationCap, Smartphone } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { profile } from "@/data/profile";

const focusAreas = [
  { icon: Braces, label: "Full-stack development" },
  { icon: Smartphone, label: "Mobile development" },
  { icon: Cpu, label: "AI/ML and intelligent systems" },
] as const;

export function AboutSection() {
  return (
    <section id="about" className="content-section section-about">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <Reveal>
            <SectionHeading
              eyebrow="01 / About"
              title="Engineering with a broad and practical perspective."
            />
          </Reveal>
          <Reveal delay={0.08}>
            <div>
              <p className="max-w-3xl text-lg leading-8 text-muted">
                I am a {profile.role.toLowerCase()} at {profile.institution} ({profile.institutionShort}),
                based in {profile.location}. I am interested in building thoughtful
                software across web, mobile and intelligent systems.
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {focusAreas.map(({ icon: Icon, label }, index) => (
                  <Reveal key={label} delay={index * 0.06} y={12}>
                    <Card className="card-lift h-full p-5">
                      <Icon className="size-5 text-accent" aria-hidden="true" />
                      <p className="mt-5 text-sm font-medium">{label}</p>
                    </Card>
                  </Reveal>
                ))}
              </div>
              <Card className="mt-3 p-5 sm:flex sm:items-start sm:gap-4">
                <GraduationCap className="size-5 shrink-0 text-accent" aria-hidden="true" />
                <p className="mt-4 text-sm leading-6 text-muted sm:mt-0">
                  Engineering approach: combine structured problem-solving, maintainable
                  architecture and careful attention to usable interfaces.
                </p>
              </Card>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
