import { Container } from "@/components/layout/container";

export function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <Container>
        <div className="grid gap-12 md:grid-cols-[0.42fr_1fr]">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
            02 / About
          </p>
          <div>
            <h2 className="display-title max-w-3xl text-4xl font-semibold leading-tight sm:text-6xl">
              Building strong fundamentals,
              <span className="text-muted"> one thoughtful product at a time.</span>
            </h2>
            <p className="mt-8 max-w-2xl text-base leading-7 text-muted sm:text-lg">
              I am a Software Engineering undergraduate focused on creating accessible,
              maintainable, and engaging digital experiences. My work combines
              engineering discipline with a considered approach to interface design.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
