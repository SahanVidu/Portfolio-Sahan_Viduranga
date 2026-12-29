import { Award, BadgeCheck } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function AchievementsSection() {
  return (
    <section id="achievements" className="content-section section-achievements">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="05 / Achievements"
            title="Academic recognition."
          />
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          <Reveal>
            <Card className="card-lift h-full p-6">
              <Award className="size-6 text-accent" aria-hidden="true" />
              <h3 className="mt-5 text-xl font-semibold">Dean&apos;s List</h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                Four consecutive Dean&apos;s List recognitions.
              </p>
            </Card>
          </Reveal>
          <Reveal delay={0.08}>
            <Card className="card-lift h-full p-6">
              <BadgeCheck className="size-6 text-accent" aria-hidden="true" />
              <h3 className="mt-5 text-xl font-semibold">Certificates</h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                Certificate details and issuer information have not been supplied.
              </p>
            </Card>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
