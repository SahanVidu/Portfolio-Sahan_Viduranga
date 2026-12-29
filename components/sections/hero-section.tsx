"use client";

import { ArrowDownRight } from "lucide-react";
import { motion } from "motion/react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section id="top" className="relative isolate min-h-[760px] overflow-hidden border-b border-line pt-24">
      <div className="hairline pointer-events-none absolute inset-0 -z-10 opacity-70" />
      <div className="pointer-events-none absolute left-[58%] top-32 -z-10 size-[420px] rounded-full bg-accent/20 blur-[110px]" />
      <Container className="flex min-h-[636px] items-end pb-16 sm:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl"
        >
          <div className="mb-8 flex items-center gap-3 text-sm text-muted">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-[#71c62f]" />
            </span>
            Software Engineering Undergraduate
          </div>
          <h1 className="display-title max-w-4xl text-[clamp(3.7rem,10vw,8.5rem)] font-semibold leading-[0.86]">
            Building with purpose,
            <span className="block font-normal text-muted">designed for impact.</span>
          </h1>
          <div className="mt-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <Button href="#work">
              Explore work
              <ArrowDownRight size={17} />
            </Button>
            <p className="max-w-sm text-sm leading-6 text-muted">
              Crafting reliable web experiences through clean architecture,
              thoughtful interfaces, and continuous learning.
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
