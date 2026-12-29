import { Award, BadgeCheck } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";

export function AchievementsSection() {
  return (
    <section id="achievements" className="border-b border-border py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="05 / Achievements"
          title="Academic recognition."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          <Card className="p-6">
            <Award className="size-6 text-accent" aria-hidden="true" />
            <h3 className="mt-5 text-xl font-semibold">Dean&apos;s List</h3>
            <p className="mt-2 text-sm leading-6 text-muted">
              Four consecutive Dean&apos;s List recognitions.
            </p>
          </Card>
          <Card className="p-6">
            <BadgeCheck className="size-6 text-accent" aria-hidden="true" />
            <h3 className="mt-5 text-xl font-semibold">Certificates</h3>
            <p className="mt-2 text-sm leading-6 text-muted">
              Certificate details and issuer information have not been supplied.
            </p>
          </Card>
        </div>
      </Container>
    </section>
  );
}
