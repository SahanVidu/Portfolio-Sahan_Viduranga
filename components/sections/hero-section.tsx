"use client";

import Image from "next/image";
import { ArrowDown, ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const entrance = shouldReduceMotion
    ? { duration: 0 }
    : { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <section
      id="top"
      className="hero-stage relative isolate flex min-h-[min(900px,100svh)] overflow-hidden pt-16"
    >
      <div className="hero-grain pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="hero-motion-field" aria-hidden="true">
        <div className="ambient-box ambient-box-one">
          <span className="ambient-box-face ambient-box-front" />
          <span className="ambient-box-face ambient-box-back" />
          <span className="ambient-box-face ambient-box-side" />
          <span className="ambient-box-face ambient-box-left" />
          <span className="ambient-box-face ambient-box-top" />
          <span className="ambient-box-face ambient-box-bottom" />
        </div>
        <div className="ambient-box ambient-box-two">
          <span className="ambient-box-face ambient-box-front" />
          <span className="ambient-box-face ambient-box-back" />
          <span className="ambient-box-face ambient-box-side" />
          <span className="ambient-box-face ambient-box-left" />
          <span className="ambient-box-face ambient-box-top" />
          <span className="ambient-box-face ambient-box-bottom" />
        </div>
        <div className="ambient-box ambient-box-three">
          <span className="ambient-box-face ambient-box-front" />
          <span className="ambient-box-face ambient-box-back" />
          <span className="ambient-box-face ambient-box-side" />
          <span className="ambient-box-face ambient-box-left" />
          <span className="ambient-box-face ambient-box-top" />
          <span className="ambient-box-face ambient-box-bottom" />
        </div>
      </div>
      <Container className="hero-content relative z-10 grid w-full items-center gap-10 pb-20 pt-20 lg:grid-cols-[1.05fr_0.95fr] xl:gap-16">
        <div className="hero-copy relative z-10 max-w-2xl">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={entrance}
            className="hero-eyebrow mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.045] px-4 py-2 backdrop-blur-sm"
          >
            <span className="size-1.5 rounded-full bg-indigo-400" />
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/75 sm:text-xs">
              {profile.role} <span className="px-1 text-white/30">/</span>{" "}
              {profile.institutionShort}
            </span>
          </motion.div>

          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 22, filter: "blur(7px)" }}
            animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ ...entrance, delay: shouldReduceMotion ? 0 : 0.08 }}
            className="display-title max-w-3xl text-[clamp(3.25rem,6.2vw,6.3rem)] font-semibold uppercase leading-[0.92] text-white"
          >
            Software,
            <span className="hero-title-second block">built with</span>
            <span className="hero-title-second block">intention.</span>
          </motion.h1>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ ...entrance, delay: shouldReduceMotion ? 0 : 0.2, duration: 0.55 }}
            className="hero-intro mt-6 max-w-xl text-sm leading-7 text-white/65 sm:text-base"
          >
            Software Engineering undergraduate at SLIIT, Sri Lanka. Interested in
            full-stack and mobile development, intelligent systems, AI/ML and IoT.
          </motion.p>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ ...entrance, delay: shouldReduceMotion ? 0 : 0.3, duration: 0.5 }}
            className="hero-actions mt-8 flex flex-wrap gap-3"
          >
            <Button href="#projects" size="md" className="hero-primary-button">
              Explore projects
              <ArrowRight size={16} />
            </Button>
            <Button href="#about" variant="ghost" size="md" className="hero-quiet-button">
              About me
            </Button>
          </motion.div>

          <motion.a
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1 }}
            transition={{ ...entrance, delay: shouldReduceMotion ? 0 : 0.48, duration: 0.45 }}
            href="#about"
            className="hero-scroll focus-ring mt-10 inline-flex items-center gap-3 rounded-full text-xs font-medium uppercase tracking-[0.18em] text-white/45 transition-colors hover:text-white/80"
          >
            <span className="grid size-8 place-items-center rounded-full border border-white/15">
              <ArrowDown size={14} />
            </span>
            Scroll to explore
          </motion.a>
        </div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
          transition={{ ...entrance, delay: shouldReduceMotion ? 0 : 0.16, duration: 0.8 }}
          className="hero-portrait-stage mx-auto w-full max-w-[390px] lg:justify-self-end"
        >
          <div className="hero-portrait-outline" aria-hidden="true" />
          <div className="hero-portrait-backplate" aria-hidden="true" />
          <div className="hero-portrait-frame">
            <Image
              src="/profile.jpg"
              alt="Portrait of the portfolio owner"
              fill
              priority
              sizes="(max-width: 640px) 72vw, (max-width: 1023px) 52vw, 390px"
              className="hero-portrait-image"
            />
          </div>
          <div className="hero-portrait-caption">
            <span className="hero-portrait-caption-dot" />
            <div>
              <p>Software Engineering</p>
              <p>SLIIT · Sri Lanka</p>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
