import { ArrowRight, Brain, HeartPulse, Quote, Scale } from "lucide-react";
import Reveal from "@/components/reveal";
import SectionHeading from "@/components/section-heading";
import { ButtonLink } from "@/components/button";
import { researchInterests } from "@/data/profile";

const interestIcons: Record<string, React.ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>> = {
  "health-illness-sociology": HeartPulse,
  "social-problems": Scale,
  "social-psychology": Brain,
  "qualitative-interpretation": Quote,
};

export default function ResearchFocus() {
  return (
    <section className="bg-white">
      <div className="container-academic py-16 sm:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Research Focus"
            title="Research Focus"
            description="Her research interests examine the social realities that shape health, illness, identity, behavior, relationships, and human well-being."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {researchInterests.map((interest, index) => {
            const Icon = interestIcons[interest.id] ?? Quote;
            return (
              <Reveal key={interest.id} delay={index * 0.08} className="h-full">
                <article className="card-surface h-full p-7">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-teal-soft text-teal">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-serif text-lg font-semibold text-navy">
                    {interest.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {interest.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-12 text-center">
            <ButtonLink href="/research" variant="outline">
              Explore Research Interests
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
