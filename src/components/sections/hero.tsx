"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { Variants } from "framer-motion";
import { ArrowRight, BookOpen } from "lucide-react";
import { ButtonLink } from "@/components/button";
import ProfilePhoto from "@/components/profile-photo";
import { siteConfig } from "@/data/profile";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut", delay: index * 0.1 },
  }),
};

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-warm">
      <div className="container-academic grid items-center gap-14 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <div>
          <motion.p
            custom={0}
            initial={reduceMotion ? false : "hidden"}
            animate={reduceMotion ? undefined : "show"}
            variants={fadeUp}
            className="eyebrow"
          >
            {siteConfig.heroLabel}
          </motion.p>

          <motion.h1
            custom={1}
            initial={reduceMotion ? false : "hidden"}
            animate={reduceMotion ? undefined : "show"}
            variants={fadeUp}
            className="mt-4 font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-navy text-balance sm:text-5xl lg:text-[3.4rem]"
          >
            Exploring Health, Society, Identity, and Human Experience
          </motion.h1>

          <motion.p
            custom={2}
            initial={reduceMotion ? false : "hidden"}
            animate={reduceMotion ? undefined : "show"}
            variants={fadeUp}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            Dr. Aisha Abimbola Adaranijo is a researcher whose work explores the social
            dimensions of health and illness, social problems, social psychology, and the
            qualitative interpretation of social life.
          </motion.p>

          <motion.p
            custom={3}
            initial={reduceMotion ? false : "hidden"}
            animate={reduceMotion ? undefined : "show"}
            variants={fadeUp}
            className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            Her research is concerned with understanding the complex relationships between
            social experiences, institutions, culture, health, identity, and human well-being.
          </motion.p>

          <motion.div
            custom={4}
            initial={reduceMotion ? false : "hidden"}
            animate={reduceMotion ? undefined : "show"}
            variants={fadeUp}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <ButtonLink href="/research">
              Explore Research
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/publications" variant="outline">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              View Publications
            </ButtonLink>
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 32 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          className="relative mx-auto w-full max-w-sm lg:max-w-none"
        >
          <div className="absolute -inset-4 rounded-[2rem] border border-teal/15" aria-hidden="true" />
          <div className="absolute -inset-8 hidden rounded-[2.5rem] border border-teal/10 lg:block" aria-hidden="true" />
          <ProfilePhoto />
        </motion.div>
      </div>
    </section>
  );
}
