import { Award, BookOpen, BriefcaseBusiness } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function EducationAndExperienceSection() {
  return (
    <section id="education" className="border-b border-border py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="04 / Education"
            title="Academic foundation and continued growth."
          />
        </Reveal>
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          <Reveal className="lg:col-span-2">
          <Card className="card-lift h-full p-6">
            <div className="flex items-start gap-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent">
                <BookOpen size={18} />
              </span>
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-accent">
                  Current
                </p>
                <h3 className="mt-2 text-xl font-semibold">
                  Software Engineering Undergraduate
                </h3>
                <p className="mt-2 text-sm text-muted">
                  Sri Lanka Institute of Information Technology (SLIIT)
                </p>
              </div>
            </div>
          </Card>
          </Reveal>

          <Reveal delay={0.07}>
          <Card className="card-lift h-full p-6">
            <div className="flex items-start gap-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent">
                <Award size={18} />
              </span>
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-accent">
                  Recognition
                </p>
                <h3 className="mt-2 text-lg font-semibold">Dean&apos;s List</h3>
                <p className="mt-2 text-sm text-muted">
                  Four consecutive recognitions
                </p>
              </div>
            </div>
          </Card>
          </Reveal>

          <Reveal className="lg:col-span-3">
          <Card className="card-lift p-6">
            <div className="flex items-start gap-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent">
                <BriefcaseBusiness size={18} />
              </span>
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-accent">
                  Industry exposure
                </p>
                <h3 className="mt-2 text-lg font-semibold">
                  Relevant experience details available on request
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
                  Professional employment and industry exposure have not been listed.
                  Verified roles and dates can be added as they are supplied.
                </p>
              </div>
            </div>
          </Card>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
