"use client";

import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function ContactSection() {
  return (
    <section id="contact" className="content-section section-contact">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <Reveal>
            <SectionHeading
              eyebrow="06 / Contact"
              title="Let&apos;s start a conversation."
              description="Professional contact details and direct social links can be connected when they are provided."
            />
          </Reveal>
          <Reveal delay={0.08}>
            <Card className="contact-card p-5 sm:p-7">
              <form
                className="grid gap-5"
                onSubmit={(event) => event.preventDefault()}
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="grid gap-2 text-sm font-medium">
                    Name
                    <input
                      name="name"
                      autoComplete="name"
                      className="h-11 rounded-lg border border-border bg-surface px-3 font-normal outline-none transition-colors placeholder:text-muted focus:border-accent"
                      placeholder="Your name"
                    />
                  </label>
                  <label className="grid gap-2 text-sm font-medium">
                    Email
                    <input
                      type="email"
                      name="email"
                      autoComplete="email"
                      className="h-11 rounded-lg border border-border bg-surface px-3 font-normal outline-none transition-colors placeholder:text-muted focus:border-accent"
                      placeholder="you@example.com"
                    />
                  </label>
                </div>
                <label className="grid gap-2 text-sm font-medium">
                  Message
                  <textarea
                    name="message"
                    rows={5}
                    className="resize-y rounded-lg border border-border bg-surface px-3 py-3 font-normal leading-6 outline-none transition-colors placeholder:text-muted focus:border-accent"
                    placeholder="How can we work together?"
                  />
                </label>
                <div>
                  <Button type="submit" disabled>
                    <Send size={16} />
                    Send message
                  </Button>
                </div>
                <p className="text-xs text-muted">
                  Form delivery is not configured.
                </p>
              </form>
            </Card>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
