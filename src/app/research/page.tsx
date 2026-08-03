import type { Metadata } from "next";
import {
  Brain,
  Compass,
  HeartPulse,
  Landmark,
  Quote,
  ScrollText,
  Users,
} from "lucide-react";
import Reveal from "@/components/reveal";
import SectionHeading from "@/components/section-heading";
import { researchAreas, researchThemes } from "@/data/research";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Research interests and scholarly focus of Dr. Aisha Abimbola Adaranijo: health and illness sociology, social problems, social psychology, and qualitative interpretation of social life.",
  alternates: { canonical: "/research" },
};

const areaMeta: Record<string, { icon: React.ComponentType<{ className?: string }> }> = {
  "health-illness-sociology": { icon: HeartPulse },
  "social-problems": { icon: Landmark },
  "social-psychology": { icon: Brain },
  "qualitative-interpretation": { icon: Quote },
};

const themeIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "Lived Experiences": Users,
  "Narratives and Meaning-Making": ScrollText,
  "Identity and Self": Compass,
  "Institutions and Society": Landmark,
  "Qualitative Inquiry": Quote,
  "Social Determinants": HeartPulse,
};

export default function ResearchPage() {
  const areaOrder = Object.keys(researchAreas);

  return (
    <>
      <section className="bg-warm">
        <div className="container-academic py-16 sm:py-20">
          <Reveal>
            <p className="eyebrow">Research</p>
            <h1 className="mt-3 max-w-3xl font-serif text-4xl font-semibold tracking-tight text-navy text-balance sm:text-5xl">
              Research Interests and Scholarly Focus
            </h1>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
              Dr. Adaranijo’s research examines the ways social structures, cultural meanings,
              institutions, relationships, and lived experiences influence health, illness,
              identity, behavior, and human well-being.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white">
        <div className="container-academic space-y-16 py-16 sm:py-24">
          {areaOrder.map((slug, index) => {
            const area = researchAreas[slug];
            const Icon = areaMeta[slug]?.icon ?? Quote;
            return (
              <Reveal key={slug} delay={index * 0.05}>
                <article className="grid gap-8 rounded-3xl border border-line bg-warm p-8 sm:p-10 lg:grid-cols-[1fr_1.4fr]">
                  <div>
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-teal text-white">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h2 className="mt-5 font-serif text-2xl font-semibold text-navy sm:text-3xl">
                      {area.heading}
                    </h2>
                    <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                      {area.intro}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-teal">
                      Areas of inquiry
                    </h3>
                    <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                      {area.topics.map((topic) => (
                        <li
                          key={topic}
                          className="rounded-xl border border-line bg-white px-4 py-3 text-sm text-navy"
                        >
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="bg-warm">
        <div className="container-academic py-16 sm:py-24">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="Research Themes"
              title="Research Themes"
              description="Cross-cutting themes that give shape and coherence to her scholarly work."
            />
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {researchThemes.map((theme, index) => {
              const Icon = themeIcons[theme.title] ?? Compass;
              return (
                <Reveal key={theme.title} delay={index * 0.06} className="h-full">
                  <article className="card-surface h-full p-7 text-center">
                    <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-teal-soft text-teal">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-serif text-lg font-semibold text-navy">
                      {theme.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{theme.description}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
