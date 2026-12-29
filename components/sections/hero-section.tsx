"use client";

import { ArrowDown, Download, Mail } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[760px] items-end overflow-hidden border-b border-border pt-16"
    >
      <div className="hairline pointer-events-none absolute inset-0 -z-20 opacity-60" />
      <div className="pointer-events-none absolute right-[-12%] top-20 -z-10 size-[420px] rounded-full bg-accent/10 blur-[100px] sm:size-[560px]" />
      <Container className="grid min-h-[696px] items-center gap-10 py-14 lg:grid-cols-[1.55fr_0.45fr]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="size-2 rounded-full bg-accent" />
            <p className="text-sm font-medium text-muted">
              {profile.role} · {profile.institutionShort}
            </p>
          </div>
          <h1 className="display-title max-w-4xl text-[clamp(3.25rem,9vw,7.5rem)] font-semibold leading-[0.92]">
            Software, built
            <span className="block text-muted">with intention.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-7 text-muted sm:text-lg">
            Undergraduate software engineer in Sri Lanka, interested in full-stack
            and mobile development, intelligent software systems, AI/ML and IoT.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href="#projects" size="md">
              View projects
              <ArrowDown size={16} />
            </Button>
            <Button variant="secondary" href="#contact" size="md">
              <Mail size={16} />
              Get in touch
            </Button>
            <Button
              variant="ghost"
              size="md"
              disabled
              aria-label="CV download available when a PDF is provided"
            >
              <Download size={16} />
              CV PDF
            </Button>
          </div>
          <div className="mt-8 flex items-center gap-2">
            <span className="mr-2 text-xs font-medium uppercase tracking-[0.14em] text-muted">
              Profiles
            </span>
            <Button
              variant="ghost"
              size="sm"
              disabled
              aria-label="GitHub profile available when URL is provided"
            >
              GitHub
            </Button>
            <Button
              variant="ghost"
              size="sm"
              disabled
              aria-label="LinkedIn profile available when URL is provided"
            >
              LinkedIn
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="hidden justify-self-end lg:block"
        >
          <div className="relative aspect-[4/5] w-[280px] overflow-hidden rounded-2xl border border-border bg-card">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_25%,var(--accent),transparent_35%),linear-gradient(145deg,var(--surface),var(--card))] opacity-90" />
            <div className="absolute inset-x-5 bottom-5 rounded-xl border border-border bg-background/80 p-4 backdrop-blur-md">
              <p className="text-sm font-medium">Profile image</p>
              <p className="mt-1 text-xs text-muted">Portrait to be added</p>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
