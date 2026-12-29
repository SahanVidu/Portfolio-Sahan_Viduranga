"use client";

import { ArrowDown, ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";

function FloatingGeometry() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="hero-orb" />
      <div className="hero-shape hero-shape-back">
        <span />
        <span />
        <span />
      </div>
      <div className="hero-cube-float">
        <div className="hero-cube">
          <span className="hero-cube-face hero-cube-front" />
          <span className="hero-cube-face hero-cube-back" />
          <span className="hero-cube-face hero-cube-right" />
          <span className="hero-cube-face hero-cube-left" />
          <span className="hero-cube-face hero-cube-top" />
          <span className="hero-cube-face hero-cube-bottom" />
        </div>
      </div>
      <div className="hero-shape hero-shape-small">
        <span />
        <span />
        <span />
      </div>
      <div className="hero-floor-light" />
    </div>
  );
}

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const transition = shouldReduceMotion
    ? { duration: 0 }
    : { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <section
      id="top"
      className="hero-stage relative isolate flex min-h-[min(900px,100svh)] overflow-hidden pt-16"
    >
      <div className="hero-grain pointer-events-none absolute inset-0" aria-hidden="true" />
      <FloatingGeometry />
      <Container className="hero-content relative z-10 flex flex-col items-center justify-center pb-20 pt-24 text-center">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={transition}
          className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.045] px-4 py-2 backdrop-blur-sm"
        >
          <span className="size-1.5 rounded-full bg-indigo-400" />
          <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/75 sm:text-xs">
            {profile.role} <span className="px-1 text-white/30">/</span>{" "}
            {profile.institutionShort}
          </span>
        </motion.div>

        <motion.h1
          initial={shouldReduceMotion ? false : { opacity: 0, y: 26, filter: "blur(8px)" }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ ...transition, delay: shouldReduceMotion ? 0 : 0.08 }}
          className="display-title relative z-10 max-w-7xl text-[clamp(3rem,7.2vw,7.5rem)] font-semibold uppercase leading-[0.9] text-white"
        >
          Engineering ideas
          <span className="hero-title-second block">into software.</span>
        </motion.h1>

        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ ...transition, delay: shouldReduceMotion ? 0 : 0.22, duration: 0.55 }}
          className="mt-6 max-w-2xl text-sm leading-7 text-white/65 sm:mt-7 sm:text-base"
        >
          Software Engineering undergraduate at SLIIT, Sri Lanka. Interested in
          full-stack and mobile development, intelligent systems, AI/ML and IoT.
        </motion.p>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ ...transition, delay: shouldReduceMotion ? 0 : 0.32, duration: 0.5 }}
          className="mt-8 flex flex-wrap justify-center gap-3"
        >
          <Button href="#projects" size="md" className="hero-primary-button">
            Explore projects
            <ArrowRight size={16} />
          </Button>
          <Button href="#about" variant="ghost" size="md" className="hero-quiet-button">
            About me
          </Button>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1 }}
          transition={{ ...transition, delay: shouldReduceMotion ? 0 : 0.5, duration: 0.5 }}
          className="absolute bottom-7 left-1/2 -translate-x-1/2"
        >
          <a
            href="#about"
            className="hero-scroll focus-ring group flex flex-col items-center gap-2 rounded-full p-2 text-white/50 transition-colors hover:text-white"
            aria-label="Scroll to learn more"
          >
            <span className="text-[9px] font-medium uppercase tracking-[0.2em]">Scroll</span>
            <span className="grid size-9 place-items-center rounded-full border border-white/20 transition-colors group-hover:border-white/50 group-hover:bg-white/5">
              <ArrowDown size={15} />
            </span>
          </a>
        </motion.div>
      </Container>
    </section>
  );
}
